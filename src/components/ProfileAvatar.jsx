const avatarImages = {
  male: '/images/avatar-male.png',
  female: '/images/avatar-female.png',
};

export default function ProfileAvatar({
  gender,
  name = 'Teman',
  className = '',
  fallbackClassName = '',
}) {
  const image = avatarImages[gender];

  if (image) {
    return (
      <img
        src={image}
        alt={`Foto profil ${name}`}
        className={`${className} shrink-0 rounded-full object-cover`}
      />
    );
  }

  return (
    <div
      className={`${className} ${fallbackClassName} flex shrink-0 items-center justify-center rounded-full`}
    >
      {(name || 'T').trim().charAt(0).toUpperCase()}
    </div>
  );
}
