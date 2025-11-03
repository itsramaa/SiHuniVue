/**
 * Base entity interface
 * All entities should extend this interface following Single Responsibility Principle
 */
export interface BaseEntity {
  id: string
  created_at?: Date | string
  updated_at?: Date | string
}

/**
 * Entity with soft delete support
 */
export interface SoftDeletableEntity extends BaseEntity {
  deleted_at?: Date | string | null
}

/**
 * Entity with timestamps
 */
export interface TimestampedEntity extends BaseEntity {
  created_at: Date | string
  updated_at: Date | string
}

