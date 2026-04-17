import {
  HiOutlineBanknotes,
  HiOutlineBriefcase,
  HiOutlineCalendarDays,
  HiOutlineChartBar,
} from "react-icons/hi2";
import Stat from "./Stat";
import { formatCurrency } from "../../utils/helpers";

export default function Stats({
  bookings,
  confirmedStays,
  numDays,
  cabinCount,
}) {
  const numBookings = bookings.length;
  const sales = bookings.reduce((acc, cur) => acc + cur.totalPrice, 0);
  const checkIns = confirmedStays.length;
  const occupation =
    confirmedStays.reduce((acc, cur) => acc + cur.numNights, 0) /
    (numDays * cabinCount);

  return (
    <>
      <Stat
        value={numBookings}
        color="blue"
        title="Bookings"
        icon={<HiOutlineBriefcase />}
      />

      <Stat
        value={formatCurrency(sales)}
        color="green"
        title="Sales"
        icon={<HiOutlineBanknotes />}
      />

      <Stat
        value={checkIns}
        color="indigo"
        title="Check ins"
        icon={<HiOutlineCalendarDays />}
      />

      <Stat
        value={Math.round(occupation * 100) + "%"}
        color="yellow"
        title="Occupancy rate"
        icon={<HiOutlineChartBar />}
      />
    </>
  );
}
