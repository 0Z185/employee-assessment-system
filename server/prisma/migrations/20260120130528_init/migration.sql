-- CreateTable
CREATE TABLE "JobFamily" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "description" TEXT
);

-- CreateTable
CREATE TABLE "Role" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "jobFamilyId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    CONSTRAINT "Role_jobFamilyId_fkey" FOREIGN KEY ("jobFamilyId") REFERENCES "JobFamily" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "RoleLevel" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "roleId" TEXT NOT NULL,
    "levelName" TEXT NOT NULL,
    "levelOrder" INTEGER NOT NULL,
    "description" TEXT,
    CONSTRAINT "RoleLevel_roleId_fkey" FOREIGN KEY ("roleId") REFERENCES "Role" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "JobFamily_name_key" ON "JobFamily"("name");
