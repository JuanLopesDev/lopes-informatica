import avatar from '../assets/avatar.webp'

export function Logo() {
  return (
    <span className="flex items-center gap-3">
      <img src={avatar} alt="" width="46" height="46" className="avatar" />
      <span className="marca">
        <b>LOPES</b>
        <i aria-hidden="true" />
        <small>INFORMÁTICA</small>
      </span>
    </span>
  )
}
