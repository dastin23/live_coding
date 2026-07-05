import { Link } from "react-router-dom";

import {
  FiCamera,
  FiTruck,
  FiTruck as FiVehicle,
  FiClock,
  FiUser,
  FiSettings,
  FiArrowRight,
} from "react-icons/fi";

interface Props {
  title: string;
  icon: string;
  color: string;
  path: string;
}

export default function CardMenu({
  title,
  icon,
  color,
  path,
}: Props) {

  const renderIcon = () => {

    switch (icon) {

      case "camera":
        return <FiCamera />;

      case "truck":
        return <FiTruck />;

      case "car":
        return <FiVehicle />;

      case "history":
        return <FiClock />;

      case "user":
        return <FiUser />;

      case "settings":
        return <FiSettings />;

      default:
        return <FiCamera />;

    }

  };

  return (

    <Link
      to={path}
      className="card-menu"
    >

      <div className={`icon ${color}`}>

        {renderIcon()}

      </div>

      <div className="card-menu-content">

        <h3>{title}</h3>

        <p>Open Module</p>

      </div>

      <div className="arrow">

        <FiArrowRight />

      </div>

    </Link>

  );

}