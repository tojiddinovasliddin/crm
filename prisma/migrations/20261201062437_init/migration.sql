-- CreateTable
CREATE TABLE "superadmin" (
    "id" SERIAL NOT NULL,
    "fullname" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "photo" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "date_birth" TIMESTAMP(3) NOT NULL,
    "status" "Status" NOT NULL,
    "create_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "update_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "superadmin_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "staff" (
    "id" SERIAL NOT NULL,
    "fullname" TEXT NOT NULL,
    "role" "Role" NOT NULL,
    "branch_id" INTEGER NOT NULL,
    "photo" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "date_birth" TIMESTAMP(3) NOT NULL,
    "phone" TEXT NOT NULL,
    "status" "Status" NOT NULL,
    "create_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "update_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "staff_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "staff_branch_id_phone_email_key" ON "staff"("branch_id", "phone", "email");

-- AddForeignKey
ALTER TABLE "staff" ADD CONSTRAINT "staff_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES "branches"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
