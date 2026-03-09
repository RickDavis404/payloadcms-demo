export const extractID = (objectOrID: { id: string } | string): string => {
  if (typeof objectOrID === 'object') {
    return objectOrID.id
  }
  return objectOrID
}
