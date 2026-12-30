import Icon from './Icons.jsx'
import { Pic } from './PageFeatures.jsx'

// The Warehouse / Godam card: one wide black card that opens the warehouse page. On the home page it sits under "Every shop gets"
// (shops.godam) and on every business page it carries that shop's own example (pages.items[].godam). The small line, the button
// and the address are shared (pages.godam).
export default function Godam({ data, labels }) {
  if (!data || !labels) return null
  return (
    <a className="gd" href={labels.href} data-track="warehouse">
      <span className="gd-ic"><Icon name="warehouse" size={26} /></span>
      <span className="gd-say">
        <small>{labels.kicker}</small>
        <b>{data.title}</b>
        <span>{data.text}</span>
        <i className="gd-go">{labels.button}<Icon name="arrow" size={16} /></i>
      </span>
      <Pic code={data.pic} />
    </a>
  )
}
