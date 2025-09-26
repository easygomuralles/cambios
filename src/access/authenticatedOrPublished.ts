import type { Access } from 'payload'

export const authenticatedOrPublished: Access = () => {
  return true;
}
