"use client"

// The ONLY file importing react-icons. Every icon of the site is exported from here
// with aria-hidden="true", so swapping the icon library is a one-file change.
import {
  FiAlertCircle,
  FiArrowRight,
  FiCheck,
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
  FiChevronUp,
  FiInfo,
  FiX,
} from "react-icons/fi"
import { IoMdStar } from "react-icons/io"
import { MdEmail } from "react-icons/md"
import { RiDoubleQuotesL } from "react-icons/ri"
import {
  FaArrowLeft,
  FaAward,
  FaClock,
  FaHammer,
  FaHome,
  FaImages,
  FaInstagram,
  FaLeaf,
  FaPhoneAlt,
  FaShieldAlt,
  FaUsers,
} from "react-icons/fa"
import { FaFacebook, FaLocationDot } from "react-icons/fa6"
import type { IconBaseProps } from "react-icons"

type IconProps = IconBaseProps

export const IconClose = (props: IconProps) => <FiX aria-hidden="true" {...props} />
export const IconCheck = (props: IconProps) => <FiCheck aria-hidden="true" {...props} />
export const IconAlert = (props: IconProps) => <FiAlertCircle aria-hidden="true" {...props} />
export const IconInfo = (props: IconProps) => <FiInfo aria-hidden="true" {...props} />
export const IconChevronDown = (props: IconProps) => <FiChevronDown aria-hidden="true" {...props} />
export const IconArrowLeft = (props: IconProps) => <FaArrowLeft aria-hidden="true" {...props} />
export const IconPhone = (props: IconProps) => <FaPhoneAlt aria-hidden="true" {...props} />
export const IconInstagram = (props: IconProps) => <FaInstagram aria-hidden="true" {...props} />
export const IconFacebook = (props: IconProps) => <FaFacebook aria-hidden="true" {...props} />
export const IconArrowRight = (props: IconProps) => <FiArrowRight aria-hidden="true" {...props} />
export const IconChevronLeft = (props: IconProps) => <FiChevronLeft aria-hidden="true" {...props} />
export const IconChevronRight = (props: IconProps) => <FiChevronRight aria-hidden="true" {...props} />
export const IconChevronUp = (props: IconProps) => <FiChevronUp aria-hidden="true" {...props} />
export const IconStar = (props: IconProps) => <IoMdStar aria-hidden="true" {...props} />
export const IconQuote = (props: IconProps) => <RiDoubleQuotesL aria-hidden="true" {...props} />
export const IconMail = (props: IconProps) => <MdEmail aria-hidden="true" {...props} />
export const IconLocation = (props: IconProps) => <FaLocationDot aria-hidden="true" {...props} />
export const IconHammer = (props: IconProps) => <FaHammer aria-hidden="true" {...props} />
export const IconLeaf = (props: IconProps) => <FaLeaf aria-hidden="true" {...props} />
export const IconShield = (props: IconProps) => <FaShieldAlt aria-hidden="true" {...props} />
export const IconClock = (props: IconProps) => <FaClock aria-hidden="true" {...props} />
export const IconAward = (props: IconProps) => <FaAward aria-hidden="true" {...props} />
export const IconHome = (props: IconProps) => <FaHome aria-hidden="true" {...props} />
export const IconUsers = (props: IconProps) => <FaUsers aria-hidden="true" {...props} />
export const IconImages = (props: IconProps) => <FaImages aria-hidden="true" {...props} />
