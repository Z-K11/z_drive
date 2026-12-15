import { prisma } from '../config/prisma.js';

const getCurrent = async (where) => {
  const content = await prisma.folder.findFirst({
    where,
    include: { children: true, files: true },
  });
  return content;
};

const createFolder = async (data) => {
  const folder = await prisma.folder.create({
    data,
  });
};

const saveFile = async (data) => {
  const file = await prisma.file.create({
    data,
  });
};

const getFile = async (fileId) => {
  const file = await prisma.file.findFirst({
    where: { id: fileId },
  });
  return file;
};

const getAllChildrenIds = async (root, user) => {
  const ids = [root];
  let next = [root];
  while (next.length) {
    const children = await prisma.folder.findMany({
      where: { parentId: { in: next }, userId: user },
      select: { id: true },
    });
    next = children.map((c) => c.id);
    ids.push(...next);
  }
  return ids;
};

const findChildUrls = async (folderIds, user) => {
  const files = await prisma.file.findMany({
    where: { folderId: { in: folderIds }, userId: user },
    select: { url: true },
  });
  return files;
};

const deleteFolders = async (id, userId) => {
  const deleted = await prisma.folder.delete({
    where: { id, userId, parentId: { not: null } },
  });
  return deleted;
};

const deleteFile = async (fileId, userId) => {
  const deleted = await prisma.file.delete({
    where: { id: fileId, userId },
  });
  return deleted;
};

const updateFolder = async (data) => {
  const updatedFolder = await prisma.folder.update({
    where: { id: data.folderId, userId: data.userId },
    data: {
      name: data.name,
    },
  });
  return updatedFolder;
};

const getDetails = async ({ id, userId }) => {
  const details = await prisma.file.findFirst({
    where: { id, userId },
    select: {
      name: true,
      size: true,
      createAt: true,
      user: { select: { f_name: true, l_name: true } },
    },
  });
  return details;
};

export {
  getCurrent,
  createFolder,
  saveFile,
  getFile,
  getAllChildrenIds,
  findChildUrls,
  deleteFolders,
  deleteFile,
  updateFolder,
  getDetails,
};
