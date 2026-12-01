ALTER TYPE "BorrowRequestStatus" RENAME TO "BorrowStatus";

CREATE TYPE "BookingStatus" AS ENUM ('PENDING', 'CONFIRMED', 'CANCELLED');

ALTER TABLE "SpaceBooking"
ADD COLUMN "status" "BookingStatus" NOT NULL DEFAULT 'CONFIRMED';
