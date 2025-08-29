export class PaginationDTO {
  constructor(query) {
    this.page = parseInt(query.page) > 0 ? parseInt(query.page) : 1
    this.limit = parseInt(query.limit) > 0 ? parseInt(query.limit) : 10
  }
}
