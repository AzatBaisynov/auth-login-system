import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Brackets, Repository } from 'typeorm';
import { SessionEntity } from '../sessions/entities/session.entity.js';
import type { UserStatus, UsersQueryDto } from './dto/users-query.dto.js';
import { UserEntity } from './entities/user.entity.js';

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 20; // ТЗ: 20 строк на странице
const ONLINE_WINDOW_MS = 90_000; // ТЗ: «Онлайн» — связь за последние 90 секунд

interface UserRow {
  id: string;
  login: string;
  displayName: string;
  lastSeenAt: Date | null;
}

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
  ) {}

  async findAll(query: UsersQueryDto) {
    const page = query.page ?? DEFAULT_PAGE;
    const limit = query.limit ?? DEFAULT_LIMIT;
    const serverTime = new Date();
    const onlineSince = new Date(serverTime.getTime() - ONLINE_WINDOW_MS);

    // Последняя связь = самый свежий heartbeat среди сессий пользователя
    const qb = this.userRepository
      .createQueryBuilder('user')
      .leftJoin(
        (sub) =>
          sub
            .from(SessionEntity, 'session')
            .select('session.user_id', 'user_id')
            .addSelect('MAX(session.last_heartbeat_at)', 'last_seen_at')
            .groupBy('session.user_id'),
        'seen',
        'seen.user_id = user.id',
      )
      .setParameter('onlineSince', onlineSince);

    const search = query.search?.trim();
    if (search) {
      // Скобки обязательны: иначе OR «перебивает» остальные условия
      qb.andWhere(
        new Brackets((where) =>
          where
            .where('user.login ILIKE :search')
            .orWhere('user.displayName ILIKE :search'),
        ),
        { search: `%${search}%` },
      );
    }

    if (query.status === 'online') {
      qb.andWhere('seen.last_seen_at >= :onlineSince');
    } else if (query.status === 'offline') {
      qb.andWhere(
        '(seen.last_seen_at IS NULL OR seen.last_seen_at < :onlineSince)',
      );
    }

    const total = await qb.getCount();
    const rows = await qb
      .select('user.id', 'id')
      .addSelect('user.login', 'login')
      .addSelect('user.displayName', 'displayName')
      .addSelect('seen.last_seen_at', 'lastSeenAt')
      .orderBy('user.login', 'ASC')
      .offset((page - 1) * limit)
      .limit(limit)
      .getRawMany<UserRow>();

    return {
      items: rows.map((row) => this.toListItem(row, onlineSince)),
      page,
      limit,
      total,
      serverTime: serverTime.toISOString(),
    };
  }

  private toListItem(row: UserRow, onlineSince: Date) {
    const lastSeenAt = row.lastSeenAt ? new Date(row.lastSeenAt) : null;
    const status: UserStatus =
      lastSeenAt && lastSeenAt >= onlineSince ? 'online' : 'offline';

    return {
      id: row.id,
      login: row.login,
      displayName: row.displayName,
      status,
      lastSeenAt: lastSeenAt?.toISOString() ?? null,
    };
  }
}
