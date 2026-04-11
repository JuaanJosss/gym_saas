-- DropForeignKey
ALTER TABLE "Memberships_Members" DROP CONSTRAINT "Memberships_Members_member_id_fkey";

-- DropForeignKey
ALTER TABLE "Memberships_Members" DROP CONSTRAINT "Memberships_Members_membership_id_fkey";

-- AddForeignKey
ALTER TABLE "Memberships_Members" ADD CONSTRAINT "Memberships_Members_member_id_fkey" FOREIGN KEY ("member_id") REFERENCES "Members"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Memberships_Members" ADD CONSTRAINT "Memberships_Members_membership_id_fkey" FOREIGN KEY ("membership_id") REFERENCES "Membership"("id") ON DELETE CASCADE ON UPDATE CASCADE;
