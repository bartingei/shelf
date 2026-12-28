import { prisma } from "./prisma";

// Stored PDFs live at "<userId>/<file>.pdf". Book records and uploads must
// never point outside their owner's folder.
export function isOwnBookPath(userId: string, path: unknown): path is string {
  if (typeof path !== "string" || !path.startsWith(`${userId}/`)) return false;
  return /^[\w-]+\.pdf$/.test(path.slice(userId.length + 1));
}

export async function ownsBook(userId: string, bookId: string): Promise<boolean> {
  const book = await prisma.book.findFirst({ where: { id: bookId, userId }, select: { id: true } });
  return book !== null;
}
