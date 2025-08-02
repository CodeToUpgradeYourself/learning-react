import { CDN_URL } from '../utils/constants';
const MenuItem = ({ menu }) => {
  const { name, imageId, description } = menu?.card?.info;
  return (
    <div className="menu-item">
      <div className="item-info">
        <h4>{name}</h4>
        <p className="desc">{description}</p>
      </div>
      <div className="item-image">
        <img src={`${CDN_URL}/${imageId}`} alt="Chango 100ml" />
      </div>
    </div>
  );
};

export default MenuItem;
