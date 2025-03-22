import BaseModel from '@/core/models/BaseModel'
import type TicketCategoryModel from '@/core/models/TicketCategoryModel'
import { useReferencialStore } from '@/stores/referencial.store'
import type TicketStatusModel from '@/core/models/TicketStatusModel'
import type UserModel from '@/core/models/UserModel'
import { useTicketStore } from '../../stores/ticket.store'

export type newTicketCommand = {
  subject: string
  description: string
  categoryId: number
}

export interface TicketCommand extends newTicketCommand {
  statusId: number
  userId: number
}

export default class TicketModel extends BaseModel {
  id: number
  subject: string
  ticket_statuses_id: number
  user_id: number
  ticket_categories_id: number
  user: UserModel

  constructor(ticket: TicketModel) {
    super(ticket.created_at, ticket.updated_at)
    this.id = ticket.id
    this.subject = ticket.subject
    this.ticket_statuses_id = ticket.ticket_statuses_id
    this.user_id = ticket.user_id
    this.ticket_categories_id = ticket.ticket_categories_id
    this.user = ticket.user
  }

  get category(): TicketCategoryModel | undefined {
    return useTicketStore().ticketCategoryById(this.ticket_categories_id)
  }

  get status(): TicketStatusModel | undefined {
    return useTicketStore().ticketStatusById(this.ticket_statuses_id)
  }
}
