import { useReducedMotion } from 'framer-motion'
import ReactBitsAnimatedContent, {
  type AnimatedContentProps,
} from './react-bits/AnimatedContent'
import ReactBitsSplitText, { type SplitTextProps } from './react-bits/SplitText'

export function SplitText({
  text,
  tag: Tag = 'span',
  className,
  ...props
}: SplitTextProps) {
  const reducedMotion = useReducedMotion()
  if (reducedMotion) return <Tag className={className}>{text}</Tag>

  return (
    <ReactBitsSplitText
      text={text}
      tag={Tag}
      className={className}
      textAlign="left"
      splitType="words"
      delay={55}
      duration={0.5}
      rootMargin="0px"
      from={headingStart}
      to={headingEnd}
      {...props}
    />
  )
}

const headingStart = { opacity: 0, yPercent: 40 }
const headingEnd = { opacity: 1, yPercent: 0 }

export function AnimatedContent({ children, ...props }: AnimatedContentProps) {
  const reducedMotion = useReducedMotion()
  if (reducedMotion) return <div className={props.className}>{children}</div>

  return (
    <ReactBitsAnimatedContent
      distance={16}
      duration={0.55}
      threshold={0.06}
      {...props}
    >
      {children}
    </ReactBitsAnimatedContent>
  )
}
