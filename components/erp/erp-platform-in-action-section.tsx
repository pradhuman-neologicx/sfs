"use client"

import { motion, useScroll, useTransform, useInView, useMotionValue, AnimatePresence } from "framer-motion"
import { useState, useEffect, useRef } from "react"

interface SidebarItem {
  id: string
  label: string
}

interface DeviceImage {
  id: string
  desktop: string
  mobile: string | string[] // Can be single image or array of images for auto-scroll
}

// Device images - matching 15 sidebar items
// For mobile images with auto-scroll, use an array: mobile: ["/images/mobile1.png", "/images/mobile2.png"]
// For single mobile image, use a string: mobile: "/images/mobile-res.png"
const deviceImages: DeviceImage[] = [
  { id: "device-1", desktop: "/images/desktop.png", mobile: ["/images/mobile-res.png", "/images/mobile-res.png", "/images/desktop.png"] },
  { id: "device-2", desktop: "/images/desktop.png", mobile: ["/images/mobile-res.png", "/images/mobile-res.png"] },
  { id: "device-3", desktop: "/images/desktop.png", mobile: ["/images/mobile-res.png", "/images/mobile-res.png", "/images/mobile-res.png", "/images/mobile-res.png"] },
  { id: "device-4", desktop: "/images/desktop.png", mobile: "/images/mobile-res.png" },
  { id: "device-5", desktop: "/images/desktop.png", mobile: ["/images/mobile-res.png", "/images/mobile-res.png"] },
  { id: "device-6", desktop: "/images/desktop.png", mobile: ["/images/mobile-res.png", "/images/mobile-res.png", "/images/mobile-res.png"] },
  { id: "device-7", desktop: "/images/desktop.png", mobile: "/images/mobile-res.png" },
  { id: "device-8", desktop: "/images/desktop.png", mobile: ["/images/mobile-res.png", "/images/mobile-res.png", "/images/mobile-res.png", "/images/mobile-res.png", "/images/mobile-res.png"] },
  { id: "device-9", desktop: "/images/desktop.png", mobile: ["/images/mobile-res.png", "/images/mobile-res.png"] },
  { id: "device-10", desktop: "/images/desktop.png", mobile: "/images/mobile-res.png" },
  { id: "device-11", desktop: "/images/desktop.png", mobile: ["/images/mobile-res.png", "/images/mobile-res.png", "/images/mobile-res.png"] },
  { id: "device-12", desktop: "/images/desktop.png", mobile: ["/images/mobile-res.png", "/images/mobile-res.png"] },
  { id: "device-13", desktop: "/images/desktop.png", mobile: "/images/mobile-res.png" },
  { id: "device-14", desktop: "/images/desktop.png", mobile: ["/images/mobile-res.png", "/images/mobile-res.png", "/images/mobile-res.png", "/images/mobile-res.png"] },
  { id: "device-15", desktop: "/images/desktop.png", mobile: ["/images/mobile-res.png", "/images/mobile-res.png", "/images/mobile-res.png"] },
]

const sidebarItems: SidebarItem[] = [
  { id: "dashboard", label: "Dashboard" },
  { id: "attendance", label: "Student Attendance" },
  { id: "course-progress", label: "Course Progress" },
  { id: "circular", label: "Circular/Messages" },
  { id: "poll", label: "Poll" },
  { id: "diary", label: "Teacher Diary" },
  { id: "marks", label: "Marks Entry in On Go" },
  { id: "report-cards", label: "Digital Report Cards" },
  { id: "events", label: "Events/holidays" },
  { id: "self-attendance", label: "Self Attendance Overview" },
  { id: "leave-management", label: "Leave Management" },
  { id: "student-management", label: "Student Management" },
  { id: "time-table", label: "Time Table" },
  { id: "transport-attendance", label: "Transport bus Attendance" },
  { id: "profile-settings", label: "Profile and settings" },
]

interface SidebarItemComponentProps {
  item: SidebarItem
  index: number
  totalItems: number
  isActive: boolean
  onItemClick: (id: string, index: number) => void
  scrollProgress: any
  isLastTwoVisible: boolean
  isScrolledToBottom: boolean
}

function SidebarItemComponent({
  item,
  index,
  totalItems,
  isActive,
  onItemClick,
  scrollProgress,
  isLastTwoVisible,
  isScrolledToBottom,
}: SidebarItemComponentProps) {
  // All items appear together with opacity as user scrolls up
  // Same scroll progress for all items
  const itemProgress = useTransform(
    scrollProgress,
    [0, 0.5],
    [0, 1]
  )
  const baseOpacity = useTransform(
    itemProgress,
    [0, 1],
    [0, 1]
  )
  const itemY = useTransform(itemProgress, [0, 1], [20, 0])

  // Apply 20% opacity to last 2 visible items (unless scrolled to bottom or active)
  // Use useTransform with proper typing
  const finalOpacity = useTransform(
    baseOpacity,
    (opacity) => {
      if (isScrolledToBottom) return opacity // Full opacity when at bottom
      if (isActive) return opacity // Full opacity for active item
      if (isLastTwoVisible) return opacity * 0.2 // 20% opacity for last 2 visible
      return opacity // Full opacity for others
    }
  )

  return (
    <motion.div
      style={{
        opacity: finalOpacity,
        y: itemY,
      }}
      className="mb-0 lg:mb-0"
    >
      <motion.button
        onClick={() => onItemClick(item.id, index)}
        className={`w-full lg:w-full text-left m-1 sm:m-2 !ml-2 sm:!ml-3 py-2 sm:py-2.5 md:py-3 px-3 lg:px-0 transition-colors duration-200 text-sm sm:text-base md:text-xl lg:text-xl xl:text-2xl font-bold whitespace-normal lg:whitespace-normal overflow-visible ${isActive ? "text-[#F48120]" : "text-gray-800"
          }`}
        whileHover={{ opacity: 0.8 }}
        whileTap={{ scale: 0.98 }}
      >
        {item.label}
      </motion.button>
      {index < totalItems - 1 && (
        <motion.div
          style={{ opacity: finalOpacity }}
          className="lg:border-b-2 border-r-2 lg:border-r-0 border-gray-400 lg:h-0"
        ></motion.div>
      )}
    </motion.div>
  )
}

interface DeviceMockupComponentProps {
  device: DeviceImage
  index: number
  totalDevices: number
  scrollProgress: any
  isLastTwoVisible: boolean
  isScrolledToBottom: boolean
  isActive: boolean
  onNextItem?: () => void // Function to cycle to next sidebar item (mobile only)
}

function DeviceMockupComponent({
  device,
  index,
  totalDevices,
  scrollProgress,
  isLastTwoVisible,
  isScrolledToBottom,
  isActive,
  onNextItem,
}: DeviceMockupComponentProps) {
  // Calculate opacity: partially visible devices get 20% opacity (unless at bottom or active)
  const targetOpacity = isScrolledToBottom ? 1 : (isActive ? 1 : (isLastTwoVisible ? 0.2 : 1))

  // Handle multiple mobile images with auto-scroll
  const mobileImages = Array.isArray(device.mobile) ? device.mobile : [device.mobile]
  const [currentMobileImageIndex, setCurrentMobileImageIndex] = useState(0)
  const mobileScrollIntervalRef = useRef<NodeJS.Timeout | null>(null)

  // Auto-scroll through mobile images if there are multiple
  useEffect(() => {
    if (mobileImages.length > 1 && isActive) {
      // Clear any existing interval
      if (mobileScrollIntervalRef.current) {
        clearInterval(mobileScrollIntervalRef.current)
      }

      // Set up auto-scroll interval (change image every 3 seconds)
      mobileScrollIntervalRef.current = setInterval(() => {
        setCurrentMobileImageIndex((prevIndex) => (prevIndex + 1) % mobileImages.length)
      }, 3000)

      // Reset to first image when component becomes active
      setCurrentMobileImageIndex(0)

      return () => {
        if (mobileScrollIntervalRef.current) {
          clearInterval(mobileScrollIntervalRef.current)
        }
      }
    } else {
      // Reset to first image when not active
      setCurrentMobileImageIndex(0)
      if (mobileScrollIntervalRef.current) {
        clearInterval(mobileScrollIntervalRef.current)
        mobileScrollIntervalRef.current = null
      }
    }
  }, [mobileImages.length, isActive])

  const currentMobileImage = mobileImages[currentMobileImageIndex]

  return (
    <div className="flex flex-row gap-3 sm:gap-4 md:gap-3 lg:gap-4 xl:gap-3 mt-3 items-center lg:items-end xl:items-center">
      {/* Desktop/Tablet Mockup - Using SVG Frame */}
      <motion.div
        className="flex justify-center sm:justify-start lg:items-end xl:items-center flex-shrink-0 w-full lg:w-full xl:w-full h-[200px] sm:h-[250px] md:h-[300px] lg:h-[350px] xl:h-[450px] max-w-[200px] sm:max-w-[250px] md:max-w-[300px] lg:max-w-[420px] xl:max-w-[550px]"
        animate={{
          opacity: targetOpacity, // Apply opacity animation on all screen sizes
        }}
        transition={{
          duration: 0.3,
          ease: "easeOut",
        }}
      >
        <div className="relative w-full h-full min-w-0 flex flex-col lg:justify-end xl:justify-start">
          {/* SVG Frame Container */}
          <div className="relative w-full " style={{ aspectRatio: '346/275', minWidth: 0, minHeight: 0 }}>
            {/* SVG Frame Background */}
            <img
              src="/images/desktop-frame.svg"
              alt="Desktop Frame"
              className="w-full h-full object-contain"
              style={{ minWidth: 0, minHeight: 0 }}
            />

            {/* Desktop image positioned inside the frame's screen area */}
            {/* Screen area: x: 10.043, y: 21.3994, width: 325.475, height: 243.314 (from SVG) */}
            <div
              className="absolute bg-gray-100 flex items-center justify-center overflow-hidden rounded-sm"
              style={{
                left: '3.2%',
                top: '7.9%',
                width: '93.6%',
                height: '88%',
                minWidth: 0,
                minHeight: 0,
              }}
            >
              <img
                src={device.desktop}
                alt={`ERP Desktop View ${index + 1}`}
                className="w-full h-full"
                style={{
                  objectFit: 'contain',
                  maxWidth: '100%',
                  maxHeight: '100%',
                }}
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Mobile Mockup Container with Chevron - Wrapped for mobile layout */}
      <div className="flex-shrink-0 flex flex-row lg:flex-col items-center lg:items-end xl:items-center gap-0 lg:gap-0">
        <motion.div
          className="w-20 sm:w-24 md:w-32 lg:w-36 xl:w-56 flex justify-center lg:items-end xl:items-center h-[200px] pt-2 md:pt-0 sm:h-[250px] md:h-[300px] lg:h-[350px] xl:h-[450px] mt-0 sm:mt-0 md:mt-0 max-w-[120px] sm:max-w-[150px] md:max-w-[180px] lg:max-w-[200px] xl:max-w-[250px]"
          animate={{
            opacity: targetOpacity,
          }}
          transition={{
            duration: 0.3,
            ease: "easeOut",
          }}
        >
          <div className="relative w-full min-w-0 flex flex-col lg:justify-end xl:justify-start lg:mt-0 xl:mt-4">
            {/* SVG Frame Container */}
            <div className="relative w-full " style={{ aspectRatio: '132/245', minWidth: 0, minHeight: 0 }}>
              {/* SVG Frame Background */}
              <img
                src="/images/mobile-frame.svg"
                alt="Mobile Frame"
                className="w-full h-full object-contain"
                style={{ minWidth: 0, minHeight: 0 }}
              />

              {/* Mobile image positioned inside the frame's screen area */}
              {/* Screen area: x: 6.718, y: 6.717, width: 118.148, height: 252.464 (from SVG) */}
              {/* Calculated: left=5.09%, top=2.53%, width=89.51%, height=94.91% */}
              <div
                className="absolute bg-gray-100 flex items-center justify-center overflow-hidden rounded-sm"
                style={{
                  left: '9.09%',
                  top: '2.9%',
                  width: '81.5%',
                  height: '94.5%',
                  minWidth: 0,
                  minHeight: 0,
                }}
              >
                {mobileImages.length > 1 ? (
                  // Multiple images with auto-scroll - use AnimatePresence for smooth transitions
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentMobileImageIndex}
                      src={currentMobileImage}
                      alt={`ERP Mobile View ${index + 1} - Image ${currentMobileImageIndex + 1}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                      style={{
                        objectFit: 'contain',
                        maxWidth: '100%',
                        maxHeight: '100%',
                        position: 'absolute',
                        width: '100%',
                        height: '100%',
                      }}
                    />
                  </AnimatePresence>
                ) : (
                  // Single image - no animation needed
                  <img
                    src={currentMobileImage}
                    alt={`ERP Mobile View ${index + 1}`}
                    style={{
                      objectFit: 'contain',
                      maxWidth: '100%',
                      maxHeight: '100%',
                    }}
                  />
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Mobile Chevron Icon - Only visible on mobile, cycles through sidebar items */}
        {onNextItem && (
          <motion.button
            onClick={onNextItem}
            className="lg:hidden flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#F48120] text-white shadow-lg hover:shadow-xl transition-shadow duration-200 flex-shrink-0 ml-1 sm:ml-1.5"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            animate={{
              y: [0, -5, 0],
            }}
            transition={{
              y: {
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
            aria-label="Next sidebar item"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-2.5 h-2.5 sm:w-3 sm:h-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </motion.button>
        )}
      </div>
    </div>
  )
}

export default function ErpPlatformInActionSection() {
  const [activeItem, setActiveItem] = useState("dashboard")
  const [devices, setDevices] = useState<DeviceImage[]>(deviceImages)
  const [lastTwoVisibleIndices, setLastTwoVisibleIndices] = useState<number[]>([])

  useEffect(() => {
    const fetchPlatformActionImages = async () => {
      try {
        const response = await fetch("https://strapi.schoolforschools.ai/api/erp-sec9s?populate=*", { cache: 'no-store' })
        const json = await response.json()

        if (json?.data && json.data.length > 0) {
          const strapiBase = "https://strapi.schoolforschools.ai"

          setDevices(prev => {
            const newDevices = [...prev]

            const sortedData = [...json.data].sort((a: any, b: any) => a.id - b.id)

            sortedData.forEach((item: any, index: number) => {
              if (index < newDevices.length) {
                const desktopUrl = item.sxdx?.[0]?.url
                  ? (item.sxdx[0].url.startsWith('http') ? item.sxdx[0].url : `${strapiBase}${item.sxdx[0].url}`)
                  : newDevices[index].desktop

                const mobileUrls = item.sxpx && item.sxpx.length > 0
                  ? item.sxpx.map((img: any) => img.url.startsWith('http') ? img.url : `${strapiBase}${img.url}`)
                  : newDevices[index].mobile

                newDevices[index] = {
                  ...newDevices[index],
                  desktop: desktopUrl,
                  mobile: mobileUrls
                }
              }
            })

            return newDevices
          })
        }
      } catch (error) {
        console.error("Failed to fetch platform action images:", error)
      }
    }
    fetchPlatformActionImages()
  }, [])

  const [isScrolledToBottom, setIsScrolledToBottom] = useState(false)
  const [deviceLastTwoVisibleIndices, setDeviceLastTwoVisibleIndices] = useState<number[]>([])
  const [isDeviceScrolledToBottom, setIsDeviceScrolledToBottom] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const deviceScrollProgress = useMotionValue(0)
  const sectionRef = useRef<HTMLDivElement>(null)
  const sidebarRef = useRef<HTMLDivElement>(null)
  const scrollableContainerRef = useRef<HTMLDivElement>(null)
  const deviceScrollableContainerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: false, margin: "-100px" })
  const isScrollingSidebar = useRef(false)
  const isScrollingDevice = useRef(false)
  const sidebarItemRefs = useRef<(HTMLDivElement | null)[]>([])
  const deviceItemRefs = useRef<(HTMLDivElement | null)[]>([])

  // Check if screen is mobile (below lg breakpoint - 1024px)
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 1024)
    }

    checkScreenSize()
    window.addEventListener('resize', checkScreenSize)

    return () => window.removeEventListener('resize', checkScreenSize)
  }, [])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end center"],
  })

  // Transform scroll progress to change active item
  const activeIndex = useTransform(
    scrollYProgress,
    [0, 1],
    [0, sidebarItems.length - 1]
  )

  // Sidebar scroll progress - starts when sidebar comes into view
  // Items appear as user scrolls up through the section
  const { scrollYProgress: sidebarScrollProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.8", "end 0.2"],
  })

  useEffect(() => {
    if (!isInView) return

    const unsubscribe = activeIndex.on("change", (latest) => {
      const index = Math.min(
        Math.max(0, Math.round(latest)),
        sidebarItems.length - 1
      )
      setActiveItem(sidebarItems[index].id)
    })
    return () => unsubscribe()
  }, [activeIndex, isInView])

  // Handle sidebar item click - scroll device container to corresponding device
  const handleSidebarItemClick = (id: string, index: number) => {
    setActiveItem(id)

    // Scroll device container to corresponding device
    const deviceContainer = deviceScrollableContainerRef.current
    const deviceElement = deviceItemRefs.current[index]

    if (deviceContainer && deviceElement) {
      isScrollingDevice.current = true
      const containerRect = deviceContainer.getBoundingClientRect()
      const elementRect = deviceElement.getBoundingClientRect()

      if (isMobile) {
        // Horizontal scroll for mobile - center the active device
        const scrollLeft = deviceContainer.scrollLeft
        const elementCenterX = elementRect.left + elementRect.width / 2
        const containerCenterX = containerRect.left + containerRect.width / 2
        const targetScroll = scrollLeft + elementCenterX - containerCenterX

        deviceContainer.scrollTo({
          left: Math.max(0, targetScroll),
          behavior: 'smooth'
        })
      } else {
        // Vertical scroll for desktop - scroll to top edge
        const scrollTop = deviceContainer.scrollTop
        const targetScroll = scrollTop + elementRect.top - containerRect.top

        deviceContainer.scrollTo({
          top: Math.max(0, targetScroll),
          behavior: 'smooth'
        })
      }

      // Reset flag after scroll animation
      setTimeout(() => {
        isScrollingDevice.current = false
      }, 500)
    }

    // Also scroll sidebar to center the clicked item
    const sidebarContainer = scrollableContainerRef.current
    const sidebarElement = sidebarItemRefs.current[index]

    if (sidebarContainer && sidebarElement) {
      isScrollingSidebar.current = true
      const containerRect = sidebarContainer.getBoundingClientRect()
      const elementRect = sidebarElement.getBoundingClientRect()

      if (isMobile) {
        // Horizontal scroll for mobile
        const scrollLeft = sidebarContainer.scrollLeft
        const targetScroll = scrollLeft + elementRect.left - containerRect.left - (containerRect.width / 2) + (elementRect.width / 2)

        sidebarContainer.scrollTo({
          left: Math.max(0, targetScroll),
          behavior: 'smooth'
        })
      } else {
        // Vertical scroll for desktop
        const scrollTop = sidebarContainer.scrollTop
        const targetScroll = scrollTop + elementRect.top - containerRect.top - (containerRect.height / 2) + (elementRect.height / 2)

        sidebarContainer.scrollTo({
          top: Math.max(0, targetScroll),
          behavior: 'smooth'
        })
      }

      // Reset flag after scroll animation
      setTimeout(() => {
        isScrollingSidebar.current = false
      }, 500)
    }
  }

  // Handle next sidebar item (for mobile chevron) - cycles to next item
  const handleNextSidebarItem = () => {
    const currentIndex = sidebarItems.findIndex(item => item.id === activeItem)
    const nextIndex = (currentIndex + 1) % sidebarItems.length
    handleSidebarItemClick(sidebarItems[nextIndex].id, nextIndex)
  }

  // Track scroll position of sidebar container to determine last 2 visible items
  // Also sync with device container (desktop only)
  // Handle mobile horizontal scroll
  useEffect(() => {
    const container = scrollableContainerRef.current
    const deviceContainer = deviceScrollableContainerRef.current
    if (!container || !deviceContainer) return

    const handleScroll = () => {
      if (isScrollingSidebar.current) return

      if (isMobile) {
        // Mobile: horizontal scroll handling
        const { scrollLeft, scrollWidth, clientWidth } = container
        const scrollRight = scrollLeft + clientWidth
        const isAtRight = scrollWidth - scrollRight < 10
        const centerX = scrollLeft + clientWidth / 2

        // Find the item closest to center
        const sidebarElements = container.querySelectorAll('[data-sidebar-item]')
        let closestIndex = 0
        let closestDistance = Infinity

        sidebarElements.forEach((el) => {
          const index = parseInt(el.getAttribute('data-sidebar-item') || '0')
          const rect = el.getBoundingClientRect()
          const elementCenterX = rect.left + rect.width / 2
          const distance = Math.abs(elementCenterX - centerX)

          if (distance < closestDistance) {
            closestDistance = distance
            closestIndex = index
          }
        })

        if (closestIndex >= 0 && closestIndex < sidebarItems.length) {
          setActiveItem(sidebarItems[closestIndex].id)
        }

        // Handle opacity for sidebar items cut off after first 2 (mobile)
        setIsScrolledToBottom(isAtRight)

        if (isAtRight) {
          // At end, no items should have reduced opacity
          setLastTwoVisibleIndices([])
        } else {
          // Find items that are cut off after the first 2 fully visible items
          const containerRect = container.getBoundingClientRect()
          const allItems: Array<{ index: number; left: number; right: number; isFullyVisible: boolean }> = []

          sidebarElements.forEach((el) => {
            const index = parseInt(el.getAttribute('data-sidebar-item') || '0')
            const rect = el.getBoundingClientRect()

            // Check if item is visible (at least partially)
            const isVisible = rect.left < containerRect.right && rect.right > containerRect.left

            if (isVisible) {
              // Check if item is fully visible (not cut off on the right)
              const isFullyVisible = rect.right <= containerRect.right
              allItems.push({
                index,
                left: rect.left,
                right: rect.right,
                isFullyVisible
              })
            }
          })

          // Sort by left position (leftmost first)
          allItems.sort((a, b) => a.left - b.left)

          // Find the first 2 fully visible items
          const fullyVisibleItems = allItems.filter(item => item.isFullyVisible).slice(0, 2)

          // Find items that are cut off (partially visible on the right) after the first 2 fully visible
          const cutOffItems: number[] = []

          if (fullyVisibleItems.length >= 2) {
            // Get the right edge of the 2nd fully visible item
            const secondItemRight = fullyVisibleItems[1].right

            // Find items that are cut off and come after the first 2 fully visible items
            allItems.forEach(item => {
              // Item is cut off (not fully visible) and starts after or at the end of the 2nd fully visible item
              if (!item.isFullyVisible && item.left >= secondItemRight) {
                cutOffItems.push(item.index)
              }
            })
          }

          // Get the last 2 cut off items (similar to desktop behavior)
          const lastTwo = cutOffItems.slice(-2)
          setLastTwoVisibleIndices(lastTwo)
        }

        // Also update device opacity based on sidebar scroll position (mobile)
        if (deviceContainer) {
          const deviceScrollRight = deviceContainer.scrollLeft + deviceContainer.clientWidth
          const deviceIsAtRight = deviceContainer.scrollWidth - deviceScrollRight < 10

          setIsDeviceScrolledToBottom(deviceIsAtRight)

          if (deviceIsAtRight) {
            // At end, no devices should have reduced opacity
            setDeviceLastTwoVisibleIndices([])
          } else {
            // Find devices that are cut off on the right
            const deviceElements = deviceContainer.querySelectorAll('[data-device-index]')
            if (deviceElements.length > 0) {
              const deviceContainerRect = deviceContainer.getBoundingClientRect()
              const partiallyVisibleDevices: number[] = []

              // Find the active device index
              const activeIndex = sidebarItems.findIndex(item => item.id === activeItem)

              // Find the device closest to center (this should be the active one)
              const centerX = deviceContainerRect.left + deviceContainerRect.width / 2
              let closestToCenterIndex = -1
              let closestDistance = Infinity

              deviceElements.forEach((el) => {
                const index = parseInt(el.getAttribute('data-device-index') || '0')
                const rect = el.getBoundingClientRect()
                const elementCenterX = rect.left + rect.width / 2
                const distance = Math.abs(elementCenterX - centerX)

                if (distance < closestDistance) {
                  closestDistance = distance
                  closestToCenterIndex = index
                }
              })

              deviceElements.forEach((el) => {
                const index = parseInt(el.getAttribute('data-device-index') || '0')
                const rect = el.getBoundingClientRect()

                // Check if device is partially visible at the right
                const isLeftVisible = rect.left < deviceContainerRect.right
                const isRightCutOff = rect.right > deviceContainerRect.right

                // Check if device is fully visible (not cut off)
                const isFullyVisible = rect.left >= deviceContainerRect.left && rect.right <= deviceContainerRect.right

                // Exclude active device, closest to center device, and fully visible devices from opacity
                if (isLeftVisible && isRightCutOff && !isFullyVisible && index !== activeIndex && index !== closestToCenterIndex) {
                  partiallyVisibleDevices.push(index)
                }
              })

              // Sort by index to maintain order
              partiallyVisibleDevices.sort((a, b) => a - b)

              // Get only the last 2 partially visible devices
              const lastTwo = partiallyVisibleDevices.slice(-2)
              setDeviceLastTwoVisibleIndices(lastTwo)
            }
          }
        }

        // Sync device container scroll with sidebar scroll (mobile)
        const sidebarProgress = scrollWidth > clientWidth ? scrollLeft / (scrollWidth - clientWidth) : 0
        const deviceScrollWidth = deviceContainer.scrollWidth
        const deviceClientWidth = deviceContainer.clientWidth
        const targetDeviceScroll = (deviceScrollWidth - deviceClientWidth) * sidebarProgress

        if (!isScrollingDevice.current && Math.abs(deviceContainer.scrollLeft - targetDeviceScroll) > 5) {
          isScrollingDevice.current = true
          deviceContainer.scrollLeft = targetDeviceScroll

          setTimeout(() => {
            isScrollingDevice.current = false
          }, 100)
        }
        return
      }

      // Desktop: vertical scroll handling

      const { scrollTop, scrollHeight, clientHeight } = container
      const scrollBottom = scrollTop + clientHeight
      const isAtBottom = scrollHeight - scrollBottom < 10 // 10px threshold

      setIsScrolledToBottom(isAtBottom)

      if (isAtBottom) {
        // At bottom, no items should have reduced opacity
        setLastTwoVisibleIndices([])
      } else {
        // Calculate which items are visible
        const itemHeight = scrollHeight / sidebarItems.length
        const visibleStartIndex = Math.floor(scrollTop / itemHeight)
        const visibleEndIndex = Math.ceil(scrollBottom / itemHeight)

        // Get last 2 visible items
        const lastTwo: number[] = []
        for (let i = visibleEndIndex - 1; i >= visibleStartIndex && lastTwo.length < 2; i--) {
          if (i >= 0 && i < sidebarItems.length) {
            lastTwo.unshift(i)
          }
        }

        setLastTwoVisibleIndices(lastTwo)
      }

      // Sync device container scroll with sidebar scroll (desktop only)
      const sidebarProgress = scrollHeight > clientHeight ? scrollTop / (scrollHeight - clientHeight) : 0
      const deviceScrollHeight = deviceContainer.scrollHeight
      const deviceClientHeight = deviceContainer.clientHeight
      const targetDeviceScroll = (deviceScrollHeight - deviceClientHeight) * sidebarProgress

      if (!isScrollingDevice.current && Math.abs(deviceContainer.scrollTop - targetDeviceScroll) > 5) {
        isScrollingDevice.current = true
        deviceContainer.scrollTop = targetDeviceScroll

        setTimeout(() => {
          isScrollingDevice.current = false
        }, 100)
      }

      // Update active item based on scroll position
      const itemHeight = scrollHeight / sidebarItems.length
      const centerIndex = Math.round((scrollTop + clientHeight / 2) / itemHeight)
      const clampedIndex = Math.min(Math.max(0, centerIndex), sidebarItems.length - 1)
      setActiveItem(sidebarItems[clampedIndex].id)
    }

    container.addEventListener('scroll', handleScroll)
    handleScroll() // Initial check

    return () => {
      container.removeEventListener('scroll', handleScroll)
    }
  }, [isMobile])

  // Track scroll position of device container to determine last 2 visible devices
  // Also calculate scroll progress for device animations
  // Also sync with sidebar container (desktop only)
  useEffect(() => {
    const container = deviceScrollableContainerRef.current
    const sidebarContainer = scrollableContainerRef.current
    if (!container || !sidebarContainer) return

    const handleScroll = () => {
      if (isScrollingDevice.current) return

      if (isMobile) {
        // Mobile: horizontal scroll handling
        const { scrollLeft, scrollWidth, clientWidth } = container
        const scrollRight = scrollLeft + clientWidth
        const isAtRight = scrollWidth - scrollRight < 10

        setIsDeviceScrolledToBottom(isAtRight)

        // Calculate scroll progress (0 to 1)
        const maxScroll = scrollWidth - clientWidth
        const progress = maxScroll > 0 ? scrollLeft / maxScroll : 0
        deviceScrollProgress.set(progress)

        if (isAtRight) {
          // At end, no devices should have reduced opacity
          setDeviceLastTwoVisibleIndices([])
        } else {
          // Get all device elements and find devices partially cut off on the right (similar to desktop bottom cutoff)
          const deviceElements = container.querySelectorAll('[data-device-index]')
          if (deviceElements.length > 0) {
            const containerRect = container.getBoundingClientRect()
            const partiallyVisibleDevices: number[] = []

            // Find the active device index
            const activeIndex = sidebarItems.findIndex(item => item.id === activeItem)

            // Find the device closest to center (this should be the active one)
            const centerX = containerRect.left + containerRect.width / 2
            let closestToCenterIndex = -1
            let closestDistance = Infinity

            deviceElements.forEach((el) => {
              const index = parseInt(el.getAttribute('data-device-index') || '0')
              const rect = el.getBoundingClientRect()
              const elementCenterX = rect.left + rect.width / 2
              const distance = Math.abs(elementCenterX - centerX)

              if (distance < closestDistance) {
                closestDistance = distance
                closestToCenterIndex = index
              }
            })

            deviceElements.forEach((el) => {
              const index = parseInt(el.getAttribute('data-device-index') || '0')
              const rect = el.getBoundingClientRect()

              // Check if device is partially visible at the right (similar to desktop: isTopVisible && isBottomCutOff)
              // For horizontal: left is visible but right is cut off
              const isLeftVisible = rect.left < containerRect.right
              const isRightCutOff = rect.right > containerRect.right

              // Check if device is fully visible (not cut off)
              const isFullyVisible = rect.left >= containerRect.left && rect.right <= containerRect.right

              // Exclude active device, closest to center device, and fully visible devices from opacity
              if (isLeftVisible && isRightCutOff && !isFullyVisible && index !== activeIndex && index !== closestToCenterIndex) {
                partiallyVisibleDevices.push(index)
              }
            })

            // Sort by index to maintain order
            partiallyVisibleDevices.sort((a, b) => a - b)

            // Get only the last 2 partially visible devices (similar to desktop behavior)
            const lastTwo = partiallyVisibleDevices.slice(-2)
            setDeviceLastTwoVisibleIndices(lastTwo)
          }
        }

        // Sync sidebar container scroll with device container scroll (mobile)
        const deviceProgress = maxScroll > 0 ? scrollLeft / maxScroll : 0
        const sidebarScrollWidth = sidebarContainer.scrollWidth
        const sidebarClientWidth = sidebarContainer.clientWidth
        const targetSidebarScroll = (sidebarScrollWidth - sidebarClientWidth) * deviceProgress

        if (!isScrollingSidebar.current && Math.abs(sidebarContainer.scrollLeft - targetSidebarScroll) > 5) {
          isScrollingSidebar.current = true
          sidebarContainer.scrollLeft = targetSidebarScroll

          setTimeout(() => {
            isScrollingSidebar.current = false
          }, 100)
        }

        // Update active item based on device scroll position (mobile)
        const deviceElements = container.querySelectorAll('[data-device-index]')
        if (deviceElements.length > 0) {
          const containerRect = container.getBoundingClientRect()
          const centerX = containerRect.left + containerRect.width / 2

          let closestIndex = 0
          let closestDistance = Infinity

          deviceElements.forEach((el) => {
            const index = parseInt(el.getAttribute('data-device-index') || '0')
            const rect = el.getBoundingClientRect()
            const elementCenterX = rect.left + rect.width / 2
            const distance = Math.abs(elementCenterX - centerX)

            if (distance < closestDistance) {
              closestDistance = distance
              closestIndex = index
            }
          })

          if (closestIndex >= 0 && closestIndex < sidebarItems.length) {
            setActiveItem(sidebarItems[closestIndex].id)
          }
        }
      } else {
        // Desktop: vertical scroll handling
        const { scrollTop, scrollHeight, clientHeight } = container
        const scrollBottom = scrollTop + clientHeight
        const isAtBottom = scrollHeight - scrollBottom < 10

        setIsDeviceScrolledToBottom(isAtBottom)

        // Calculate scroll progress (0 to 1)
        const maxScroll = scrollHeight - clientHeight
        const progress = maxScroll > 0 ? scrollTop / maxScroll : 0
        deviceScrollProgress.set(progress)

        if (isAtBottom) {
          setDeviceLastTwoVisibleIndices([])
        } else {
          // Get all device elements
          const deviceElements = container.querySelectorAll('[data-device-index]')
          if (deviceElements.length > 0) {
            const containerRect = container.getBoundingClientRect()
            const partiallyVisibleDevices: number[] = []

            deviceElements.forEach((el) => {
              const index = parseInt(el.getAttribute('data-device-index') || '0')
              const rect = el.getBoundingClientRect()

              const isTopVisible = rect.top < containerRect.bottom
              const isBottomCutOff = rect.bottom > containerRect.bottom

              if (isTopVisible && isBottomCutOff) {
                partiallyVisibleDevices.push(index)
              }
            })

            partiallyVisibleDevices.sort((a, b) => a - b)
            setDeviceLastTwoVisibleIndices(partiallyVisibleDevices)
          }
        }

        // Sync sidebar container scroll with device container scroll (desktop only)
        const deviceProgress = maxScroll > 0 ? scrollTop / maxScroll : 0
        const sidebarScrollHeight = sidebarContainer.scrollHeight
        const sidebarClientHeight = sidebarContainer.clientHeight
        const targetSidebarScroll = (sidebarScrollHeight - sidebarClientHeight) * deviceProgress

        if (!isScrollingSidebar.current && Math.abs(sidebarContainer.scrollTop - targetSidebarScroll) > 5) {
          isScrollingSidebar.current = true
          sidebarContainer.scrollTop = targetSidebarScroll

          setTimeout(() => {
            isScrollingSidebar.current = false
          }, 100)
        }

        // Update sidebar opacity states based on device scroll position
        const sidebarScrollTop = sidebarContainer.scrollTop
        const sidebarScrollBottom = sidebarScrollTop + sidebarClientHeight
        const sidebarIsAtBottom = sidebarScrollHeight - sidebarScrollBottom < 10

        setIsScrolledToBottom(sidebarIsAtBottom)

        if (sidebarIsAtBottom) {
          setLastTwoVisibleIndices([])
        } else {
          const sidebarItemHeight = sidebarScrollHeight / sidebarItems.length
          const visibleStartIndex = Math.floor(sidebarScrollTop / sidebarItemHeight)
          const visibleEndIndex = Math.ceil(sidebarScrollBottom / sidebarItemHeight)

          const lastTwo: number[] = []
          for (let i = visibleEndIndex - 1; i >= visibleStartIndex && lastTwo.length < 2; i--) {
            if (i >= 0 && i < sidebarItems.length) {
              lastTwo.unshift(i)
            }
          }

          setLastTwoVisibleIndices(lastTwo)
        }

        // Update active item based on device scroll position (desktop)
        const deviceElements = container.querySelectorAll('[data-device-index]')
        if (deviceElements.length > 0) {
          const containerRect = container.getBoundingClientRect()
          const centerY = containerRect.top + containerRect.height / 2

          let closestIndex = 0
          let closestDistance = Infinity

          deviceElements.forEach((el) => {
            const index = parseInt(el.getAttribute('data-device-index') || '0')
            const rect = el.getBoundingClientRect()
            const elementCenterY = rect.top + rect.height / 2
            const distance = Math.abs(elementCenterY - centerY)

            if (distance < closestDistance) {
              closestDistance = distance
              closestIndex = index
            }
          })

          if (closestIndex >= 0 && closestIndex < sidebarItems.length) {
            setActiveItem(sidebarItems[closestIndex].id)
          }
        }
      }
    }

    container.addEventListener('scroll', handleScroll)
    handleScroll() // Initial check

    // Also check on resize
    window.addEventListener('resize', handleScroll)

    return () => {
      container.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [isMobile])

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-white py-8 sm:py-14 md:py-18 lg:py-24 xl:py-32 overflow-hidden"
    >
      <div className="w-full max-w-[1400px] xl:max-w-[1600px] 2xl:max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-10 md:mb-14 lg:mb-20"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-800 leading-tight">
            The ERP Platform in Action
          </h2>
        </motion.div>

        {/* Main Content: Devices on top (mobile), Sidebar at bottom (mobile) */}
        <div className="flex flex-col lg:flex-row gap-4 sm:gap-5 md:gap-6 lg:gap-8 xl:gap-12 items-start mx-2 sm:mx-4 md:mx-6 lg:mx-12 xl:mx-16">
          {/* Left Sidebar - Bottom on mobile, Left on desktop */}
          <div
            ref={sidebarRef}
            className="w-full lg:w-48 xl:w-72 flex-shrink-0 overflow-visible order-2 lg:order-1"
          >
            <div className="bg-white lg:sticky lg:top-24">
              {/* Arrow Icon - Hidden on mobile */}
              <div className="mb-4 hidden lg:flex justify-center">
                <motion.div
                  animate={{
                    y: [0, -5, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                </motion.div>
              </div>

              {/* Sidebar Items - Grid on mobile, vertical list on desktop */}
              <div
                ref={scrollableContainerRef}
                className="lg:max-h-[550px] xl:max-h-[800px] overflow-y-auto lg:overflow-y-auto overflow-x-hidden lg:overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
                style={{
                  scrollbarWidth: 'none',
                  msOverflowStyle: 'none',
                }}
              >
                {/* Mobile: Grid Layout - 3 columns, 5 rows (15 items) */}
                <div className="lg:hidden bg-white">
                  <nav className="grid grid-cols-3 min-w-0">
                    {sidebarItems.map((item, index) => {
                      const isActive = activeItem === item.id

                      // Calculate row and column position (3 columns, 5 rows)
                      const row = Math.floor(index / 3)
                      const col = index % 3
                      const isLastRow = row === 4 // 5 rows (0-4), last row is row 4
                      const isLastCol = col === 2

                      // Add dividers: right border except for last column, bottom border except for last row
                      const showRightDivider = !isLastCol
                      const showBottomDivider = !isLastRow

                      return (
                        <div
                          key={item.id}
                          ref={(el) => {
                            sidebarItemRefs.current[index] = el
                          }}
                          data-sidebar-item={index}
                          className={`${showBottomDivider ? 'border-b border-gray-400' : ''
                            } relative overflow-hidden min-w-0`}
                          style={{ minWidth: 0 }}
                        >
                          {/* Column divider with vertical padding to not touch row lines */}
                          {showRightDivider && (
                            <div
                              className="absolute right-0 w-px bg-gray-400 top-3 bottom-3 sm:top-4 sm:bottom-4 z-10"
                            />
                          )}
                          <motion.button
                            onClick={() => handleSidebarItemClick(item.id, index)}
                            className={`w-full h-full text-center py-3 sm:py-4 px-2 sm:px-3 transition-colors duration-200 text-xs sm:text-sm font-bold whitespace-normal break-words ${isActive ? "text-[#F48120]" : "text-gray-800"
                              }`}
                            style={{
                              wordBreak: 'break-word',
                              overflowWrap: 'anywhere',
                              overflow: 'hidden',
                              minWidth: 0,
                              maxWidth: '100%',
                            }}
                            whileHover={{ opacity: 0.8 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            {item.label}
                          </motion.button>
                        </div>
                      )
                    })}
                  </nav>
                </div>

                {/* Desktop: Vertical List */}
                <nav className="hidden lg:flex flex-col gap-0">
                  {sidebarItems.map((item, index) => {
                    const isActive = activeItem === item.id
                    const isLastTwoVisible = lastTwoVisibleIndices.includes(index)
                    return (
                      <div
                        key={item.id}
                        ref={(el) => {
                          sidebarItemRefs.current[index] = el
                        }}
                        data-sidebar-item={index}
                        className="flex-shrink-0 overflow-visible"
                      >
                        <SidebarItemComponent
                          item={item}
                          index={index}
                          totalItems={sidebarItems.length}
                          isActive={isActive}
                          onItemClick={handleSidebarItemClick}
                          scrollProgress={sidebarScrollProgress}
                          isLastTwoVisible={isLastTwoVisible}
                          isScrolledToBottom={isScrolledToBottom}
                        />
                      </div>
                    )
                  })}
                </nav>
              </div>
            </div>
          </div>

          {/* Right Side: Device Mockups - Top on mobile, Right on desktop */}
          <div className="flex-1 w-full order-1 lg:order-2">
            <div
              ref={deviceScrollableContainerRef}
              className="lg:max-h-[700px] xl:max-h-[800px] overflow-y-auto lg:overflow-y-auto overflow-x-auto lg:overflow-x-hidden [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
              style={{
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
              }}
            >
              <div className="flex flex-row lg:flex-col gap-6 sm:gap-7 md:gap-8 lg:gap-12 xl:gap-12 items-start justify-start pl-0 sm:pl-0 md:pl-0 pr-2 sm:pr-4 lg:px-0">
                {devices.map((device, index) => {
                  const isLastTwoVisible = deviceLastTwoVisibleIndices.includes(index)
                  const activeIndex = sidebarItems.findIndex(item => item.id === activeItem)
                  const isActive = index === activeIndex
                  return (
                    <div
                      key={device.id}
                      ref={(el) => {
                        deviceItemRefs.current[index] = el
                      }}
                      data-device-index={index}
                      className="flex-shrink-0"
                    >
                      <DeviceMockupComponent
                        device={device}
                        index={index}
                        totalDevices={devices.length}
                        scrollProgress={deviceScrollProgress}
                        isLastTwoVisible={isLastTwoVisible}
                        isScrolledToBottom={isDeviceScrolledToBottom}
                        isActive={isActive}
                        onNextItem={isActive ? handleNextSidebarItem : undefined}
                      />
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

