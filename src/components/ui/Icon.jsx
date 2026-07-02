import {
  FiClock,
  FiWifi,
  FiShield,
  FiBriefcase,
  FiHeart,
  FiMapPin,
} from 'react-icons/fi';
import {
  TbBed,
  TbSnowflake,
  TbElevator,
  TbParking,
  TbPlugConnected,
  TbSparkles,
} from 'react-icons/tb';
import {
  MdOutlineCleaningServices,
  MdRoomService,
  MdFamilyRestroom,
  MdOutlineRestaurant,
  MdOutlineCelebration,
} from 'react-icons/md';

const map = {
  bed: TbBed,
  clock: FiClock,
  snow: TbSnowflake,
  elevator: TbElevator,
  parking: TbParking,
  wifi: FiWifi,
  power: TbPlugConnected,
  broom: MdOutlineCleaningServices,
  'room-service': MdRoomService,
  family: MdFamilyRestroom,
  dining: MdOutlineRestaurant,
  event: MdOutlineCelebration,
  briefcase: FiBriefcase,
  shield: FiShield,
  sparkle: TbSparkles,
  heart: FiHeart,
  location: FiMapPin,
};

export default function Icon({ name, className = '' }) {
  const Cmp = map[name] || TbSparkles;
  return <Cmp className={className} aria-hidden />;
}
