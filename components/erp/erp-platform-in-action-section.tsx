"use client"

import { motion, useScroll, useTransform, useInView, useMotionValue, AnimatePresence } from "framer-motion"
import { useState, useEffect, useRef } from "react"
import { fetchStrapi, getStrapiMediaUrl } from "@/lib/strapi"
import Image from "next/image"
import Link from "next/link"
import { ScrollArea } from "@/components/ui/scroll-area"
import { ArrowRight } from "lucide-react"

const MotionImage = motion(Image)

interface SidebarItem {
  id: string
  label: string
}

interface DeviceImage {
  id: string
  desktop: string
  mobile: string | string[] // Can be single image or array of images for auto-scroll
  fullImage?: string
}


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
        className={`w-full lg:w-full text-left py-2 sm:py-2.5 md:py-3 px-3 lg:px-4 transition-all duration-300 text-sm sm:text-base md:text-[18px] lg:text-[18px] xl:text-[20px] font-semibold whitespace-normal lg:whitespace-normal overflow-visible ${isActive
          ? "text-[#F48120] bg-gradient-to-b from-[#F48120]/30 to-transparent rounded-t-2xl"
          : "text-gray-800 hover:text-[#F48120] hover:bg-gray-50"
          }`}
        whileHover={{ opacity: 0.8 }}
        whileTap={{ scale: 0.98 }}
      >
        {item.label}
      </motion.button>
      {index < totalItems - 1 && (
        <motion.div
          style={{ opacity: finalOpacity }}
          className="lg:border-b-2 border-r-2 lg:border-r-0 border-[#EBE3DD] lg:h-0"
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

      // Reset to first image after the effect has committed
      const resetFrame = requestAnimationFrame(() => {
        setCurrentMobileImageIndex(0)
      })

      return () => {
        cancelAnimationFrame(resetFrame)
        if (mobileScrollIntervalRef.current) {
          clearInterval(mobileScrollIntervalRef.current)
          mobileScrollIntervalRef.current = null
        }
      }
    } else {
      // Reset to first image after the effect has committed
      const resetFrame = requestAnimationFrame(() => {
        setCurrentMobileImageIndex(0)
      })
      if (mobileScrollIntervalRef.current) {
        clearInterval(mobileScrollIntervalRef.current)
        mobileScrollIntervalRef.current = null
      }

      return () => cancelAnimationFrame(resetFrame)
    }
  }, [mobileImages.length, isActive])

  const currentMobileImage = mobileImages[currentMobileImageIndex]

  if (device.fullImage) {
    return (
      <div className="flex justify-center items-center w-full mt-3">
        <motion.div
          className="flex justify-center items-center flex-shrink-0 w-full max-w-[900px]"
          animate={{ opacity: targetOpacity }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <Image
            src={device.fullImage}
            width={900}
            height={600}
            sizes="(max-width: 900px) 100vw, 900px"
            alt={`ERP View ${index + 1}`}
            className="w-full h-auto object-contain"
          />
        </motion.div>
      </div>
    )
  }

  return (
    <div className="flex flex-row gap-2 xs:gap-3 sm:gap-4 md:gap-5 lg:gap-4 xl:gap-6 2xl:gap-8 mt-2 sm:mt-3 lg:mt-0 items-center lg:items-end xl:items-center justify-center w-full max-w-full overflow-hidden">
      {/* Desktop/Tablet Mockup - Using SVG Frame */}
      <motion.div
        className="flex justify-center lg:items-end xl:items-center flex-shrink-0 w-full lg:w-full xl:w-full h-[150px] xs:h-[190px] sm:h-[250px] md:h-[330px] lg:h-[430px] xl:h-[530px] 2xl:h-[620px] max-w-[160px] xs:max-w-[210px] sm:max-w-[290px] md:max-w-[410px] lg:max-w-[510px] xl:max-w-[650px] 2xl:max-w-[760px]"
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
            <Image
              src="/images/desktop-frame.svg" alt="Desktop Frame" fill sizes="(max-width: 1024px) 100vw, 70vw"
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
              <Image
                src={device.desktop}
                fill
                sizes="(max-width: 900px) 100vw, 900px"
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
          className="w-14 xs:w-18 sm:w-24 md:w-32 lg:w-36 xl:w-48 2xl:w-56 flex justify-center lg:items-end xl:items-center h-[150px] xs:h-[190px] sm:h-[250px] md:h-[330px] lg:h-[350px] xl:h-[440px] 2xl:h-[510px] max-w-[75px] xs:max-w-[100px] sm:max-w-[140px] md:max-w-[180px] lg:max-w-[200px] xl:max-w-[250px] 2xl:max-w-[290px]"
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
                  <Image
                    src={currentMobileImage}
                    fill
                    sizes="(max-width: 1024px) 50vw, 30vw"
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

      </div>
    </div>
  )
}

export default function ErpPlatformInActionSection() {
  const [sidebarItems, setSidebarItems] = useState<SidebarItem[]>([])
  const [heading, setHeading] = useState("")
  const [description, setDescription] = useState("")
  const [activeItem, setActiveItem] = useState("")
  const [devices, setDevices] = useState<DeviceImage[]>([])
  const [lastTwoVisibleIndices, setLastTwoVisibleIndices] = useState<number[]>([])

  useEffect(() => {
    const fetchPlatformActionImages = async () => {
      try {
        const response = await fetch("https://strapi.schoolforschools.ai/api/schools-os-schools-os-in-actions?populate[SchoolsOSinAction][populate]=*")
        const json = await response.json()

        if (json?.data && json.data.length > 0) {
          const content = json.data[0];

          if (content.Heading) setHeading(content.Heading);

          if (content.Description && content.Description.length > 0) {
            const descText = content.Description.map((p: any) => p.children.map((c: any) => c.text).join("")).join("\n");
            setDescription(descText);
          }

          if (content.SchoolsOSinAction && content.SchoolsOSinAction.length > 0) {
            const newSidebarItems = content.SchoolsOSinAction.map((item: any, index: number) => ({
              id: `device-${index + 1}`,
              label: item.Title
            }));

            const newDevices = content.SchoolsOSinAction.map((item: any, index: number) => ({
              id: `device-${index + 1}`,
              desktop: "/images/desktop.png",
              mobile: "/images/mobile-res.png",
              fullImage: item.Image?.url ? `https://strapi.schoolforschools.ai${item.Image.url}` : undefined
            }));

            setSidebarItems(newSidebarItems);
            setDevices(newDevices);
            if (newSidebarItems.length > 0) {
              setActiveItem(newSidebarItems[0].id);
            }
          }
        }
      } catch (error) {
        console.error("Failed to fetch platform action data:", error)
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
  const sidebarItemsRef = useRef(sidebarItems)
  const activeItemRef = useRef(activeItem)

  useEffect(() => {
    sidebarItemsRef.current = sidebarItems
    activeItemRef.current = activeItem
  }, [sidebarItems, activeItem])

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
    [0, Math.max(0, sidebarItems.length - 1)]
  )

  // Sidebar scroll progress - starts when sidebar comes into view
  // Items appear as user scrolls up through the section
  const { scrollYProgress: sidebarScrollProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.8", "end 0.2"],
  })

  // Handle sidebar item click - update active item and scroll containers
  const handleSidebarItemClick = (id: string, index: number) => {
    setActiveItem(id)

    // Scroll the sidebar container to center the selected item
    const container = scrollableContainerRef.current
    if (container) {
      isScrollingSidebar.current = true
      if (isMobile) {
        const itemWidth = container.scrollWidth / sidebarItems.length
        const targetScrollLeft = index * itemWidth + itemWidth / 2 - container.clientWidth / 2
        container.scrollTo({ left: targetScrollLeft, behavior: 'smooth' })
      } else {
        const itemHeight = container.scrollHeight / sidebarItems.length
        const targetScrollTop = index * itemHeight + itemHeight / 2 - container.clientHeight / 2
        container.scrollTo({ top: targetScrollTop, behavior: 'smooth' })
      }
      setTimeout(() => {
        isScrollingSidebar.current = false
      }, 500)
    }

    // Scroll the device container to match the selected item
    const deviceContainer = deviceScrollableContainerRef.current
    if (deviceContainer) {
      isScrollingDevice.current = true
      if (isMobile) {
        const itemWidth = deviceContainer.scrollWidth / sidebarItems.length
        const targetScrollLeft = index * itemWidth + itemWidth / 2 - deviceContainer.clientWidth / 2
        deviceContainer.scrollTo({ left: targetScrollLeft, behavior: 'smooth' })
      } else {
        const itemHeight = deviceContainer.scrollHeight / sidebarItems.length
        const targetScrollTop = index * itemHeight + itemHeight / 2 - deviceContainer.clientHeight / 2
        deviceContainer.scrollTo({ top: targetScrollTop, behavior: 'smooth' })
      }
      setTimeout(() => {
        isScrollingDevice.current = false
      }, 500)
    }
  }

  // Handle next sidebar item (for mobile chevron) - cycles to next item
  const handleNextSidebarItem = () => {
    const currentIndex = sidebarItems.findIndex(item => item.id === activeItem)
    const nextIndex = (currentIndex + 1) % sidebarItems.length
    handleSidebarItemClick(sidebarItems[nextIndex].id, nextIndex)
  }

  // Handle previous sidebar item
  const handlePrevSidebarItem = () => {
    const currentIndex = sidebarItems.findIndex(item => item.id === activeItem)
    const prevIndex = (currentIndex - 1 + sidebarItems.length) % sidebarItems.length
    handleSidebarItemClick(sidebarItems[prevIndex].id, prevIndex)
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

        if (closestIndex >= 0 && closestIndex < sidebarItemsRef.current.length) {
          setActiveItem(sidebarItemsRef.current[closestIndex].id)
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
              const activeIndex = sidebarItemsRef.current.findIndex(item => item.id === activeItemRef.current)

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
        const itemHeight = scrollHeight / sidebarItemsRef.current.length
        const visibleStartIndex = Math.floor(scrollTop / itemHeight)
        const visibleEndIndex = Math.ceil(scrollBottom / itemHeight)

        // Get last 2 visible items
        const lastTwo: number[] = []
        for (let i = visibleEndIndex - 1; i >= visibleStartIndex && lastTwo.length < 2; i--) {
          if (i >= 0 && i < sidebarItemsRef.current.length) {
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
      const itemHeight = scrollHeight / sidebarItemsRef.current.length
      const centerIndex = Math.round((scrollTop + clientHeight / 2) / itemHeight)
      const clampedIndex = Math.min(Math.max(0, centerIndex), sidebarItemsRef.current.length - 1)
      setActiveItem(sidebarItemsRef.current[clampedIndex].id)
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
            const activeIndex = sidebarItemsRef.current.findIndex(item => item.id === activeItemRef.current)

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

          if (closestIndex >= 0 && closestIndex < sidebarItemsRef.current.length) {
            setActiveItem(sidebarItemsRef.current[closestIndex].id)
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
          const sidebarItemHeight = sidebarScrollHeight / sidebarItemsRef.current.length
          const visibleStartIndex = Math.floor(sidebarScrollTop / sidebarItemHeight)
          const visibleEndIndex = Math.ceil(sidebarScrollBottom / sidebarItemHeight)

          const lastTwo: number[] = []
          for (let i = visibleEndIndex - 1; i >= visibleStartIndex && lastTwo.length < 2; i--) {
            if (i >= 0 && i < sidebarItemsRef.current.length) {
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

          if (closestIndex >= 0 && closestIndex < sidebarItemsRef.current.length) {
            setActiveItem(sidebarItemsRef.current[closestIndex].id)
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
  }, [isMobile, deviceScrollProgress])

  if (sidebarItems.length === 0 || devices.length === 0) {
    return <section ref={sectionRef} className="w-full min-h-[500px] animate-pulse bg-gray-50" />;
  }

  return (
    <section
      id="schoolos-in-action"
      ref={sectionRef}
      className="relative w-full bg-white py-6 xs:py-8 sm:py-12 md:py-16 lg:py-24 xl:py-32 overflow-hidden"
    >
      <div className="w-full max-w-[1400px] xl:max-w-[1600px] 2xl:max-w-[1800px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
        {/* Title */}
        {/* Header Section with Title, Description and Navigation Buttons */}
        <div className="relative flex flex-col items-center w-full mb-6 sm:mb-10 md:mb-14 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center max-w-full sm:max-w-xl md:max-w-2xl lg:max-w-3xl text-center px-2 sm:px-0"
          >
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[48px] font-extrabold leading-tight sm:leading-snug lg:leading-[64px] capitalize tracking-normal max-w-full sm:max-w-lg lg:max-w-[517px] font-montserrat text-gray-800 text-center">
              {heading.split(/\b(in)\b/gi).map((part, index) =>
                part.toLowerCase() === 'in' ? (
                  <span key={index} className="text-[#F37521]">{part}</span>
                ) : (
                  part
                )
              )}
            </h2>
            <p className="mt-2 xs:mt-3 sm:mt-4 text-xs xs:text-sm sm:text-base md:text-xl lg:text-[24px] font-medium leading-normal sm:leading-relaxed lg:leading-[36px] tracking-normal font-montserrat text-[#4A4A4A] whitespace-pre-wrap text-center max-w-full sm:max-w-xl lg:max-w-[564px] align-middle">
              {description}
            </p>
          </motion.div>

          {/* Navigation Buttons - Always positioned on the right */}
          <div className="flex gap-2.5 sm:gap-3 md:gap-4 mt-4 sm:mt-6 lg:mt-0 shrink-0 w-full lg:w-auto justify-end lg:absolute lg:right-0 lg:bottom-0">
            <button
              onClick={handlePrevSidebarItem}
              className="w-9 h-9 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-full bg-white shadow-md flex items-center justify-center transition-transform hover:scale-105 active:scale-95 focus:outline-none hover:bg-gray-50 border border-gray-100"
              aria-label="Previous item"
            >
              <Image src="/images/left.svg" alt="Previous" width={24} height={14} className="w-[18px] sm:w-[22px] md:w-[24px] h-[11px] sm:h-[13px] md:h-[14px]" />
            </button>
            <button
              onClick={handleNextSidebarItem}
              className="w-9 h-9 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-full bg-white shadow-md flex items-center justify-center transition-transform hover:scale-105 active:scale-95 focus:outline-none hover:bg-gray-50 border border-gray-100"
              aria-label="Next item"
            >
              <Image src="/images/Righ.svg" alt="Next" width={24} height={14} className="w-[18px] sm:w-[22px] md:w-[24px] h-[11px] sm:h-[13px] md:h-[14px]" />
            </button>
          </div>
        </div>

        {/* Main Content: Devices on top (mobile), Sidebar at bottom (mobile) */}
        <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 lg:gap-6 xl:gap-10 2xl:gap-14 items-start justify-between w-full">
          {/* Left Sidebar - Bottom on mobile, Left on desktop */}
          <div
            ref={sidebarRef}
            className="w-full lg:w-56 xl:w-72 2xl:w-80 flex-shrink-0 overflow-visible order-2 lg:order-1"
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

              {/* Sidebar Items - Grid on mobile/tablet, vertical list on desktop */}
              <ScrollArea
                className="lg:h-[460px] xl:h-[560px] 2xl:h-[640px] pr-2"
                viewportRef={scrollableContainerRef}
                viewportClassName="scroll-smooth"
                thumbClassName="!bg-transparent before:absolute before:inset-x-0 before:top-0 before:h-[50px] before:bg-[#F48120] before:rounded-full"
                scrollbarClassName="w-[5px] bg-[#EBE3DD4D] rounded-full"
              >
                {/* Mobile & Tablet: Responsive Grid Layout */}
                <div className="lg:hidden bg-[#EBE3DD] border border-[#EBE3DD] rounded-xl overflow-hidden shadow-sm my-2">
                  <nav className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-3 md:grid-cols-4 min-w-0 gap-[1px] bg-[#EBE3DD]">
                    {sidebarItems.map((item, index) => {
                      const isActive = activeItem === item.id
                      const total = sidebarItems.length

                      // Calculate dynamic col-span so the last row is fully filled with no empty cells
                      let colSpan2 = "col-span-1"
                      let colSpan3 = "xs:col-span-1 sm:col-span-1"
                      let colSpan4 = "md:col-span-1"

                      if (total % 2 === 1 && index === total - 1) {
                        colSpan2 = "col-span-2"
                      }
                      const rem3 = total % 3
                      if (rem3 === 1 && index === total - 1) {
                        colSpan3 = "xs:col-span-3 sm:col-span-3"
                      } else if (rem3 === 2 && index === total - 1) {
                        colSpan3 = "xs:col-span-2 sm:col-span-2"
                      }
                      const rem4 = total % 4
                      if (rem4 === 1 && index === total - 1) {
                        colSpan4 = "md:col-span-4"
                      } else if (rem4 === 2 && (index === total - 1 || index === total - 2)) {
                        colSpan4 = "md:col-span-2"
                      } else if (rem4 === 3 && index === total - 1) {
                        colSpan4 = "md:col-span-2"
                      }

                      const colSpanClass = `${colSpan2} ${colSpan3} ${colSpan4}`

                      return (
                        <div
                          key={item.id}
                          ref={(el) => {
                            sidebarItemRefs.current[index] = el
                          }}
                          data-sidebar-item={index}
                          className={`bg-white min-w-0 flex items-center justify-center min-h-[48px] xs:min-h-[52px] sm:min-h-[56px] ${colSpanClass}`}
                          style={{ minWidth: 0 }}
                        >
                          <motion.button
                            onClick={() => handleSidebarItemClick(item.id, index)}
                            className={`w-full h-full text-center py-2 xs:py-2.5 sm:py-3 px-1.5 xs:px-2 sm:px-3 transition-all duration-300 text-[11px] xs:text-xs sm:text-sm font-semibold flex items-center justify-center whitespace-normal break-words ${isActive
                              ? "text-[#F48120] bg-gradient-to-b from-[#F48120]/20 to-white font-bold"
                              : "text-gray-800 hover:text-[#F48120] hover:bg-gray-50 bg-white"
                              }`}
                            style={{
                              wordBreak: 'break-word',
                              overflowWrap: 'anywhere',
                              overflow: 'hidden',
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
              </ScrollArea>
            </div>
          </div>

          {/* Right Side: Device Mockup - Top on mobile, Right on desktop */}
          <div className="flex-1 w-full order-1 lg:order-2 flex flex-col justify-center items-center gap-4 sm:gap-6">
            <DeviceMockupComponent
              device={devices[sidebarItems.findIndex(item => item.id === activeItem)]}
              index={sidebarItems.findIndex(item => item.id === activeItem)}
              totalDevices={devices.length}
              scrollProgress={deviceScrollProgress}
              isLastTwoVisible={false}
              isScrolledToBottom={false}
              isActive={true}
              onNextItem={handleNextSidebarItem}
            />

            <div className="flex justify-center w-full">
              {(() => {
                const activeSidebarItem = sidebarItems.find(item => item.id === activeItem);
                const currentLabel = activeSidebarItem?.label?.toLowerCase().trim() || "";

                // Render the Learn More button for approved framework screens:
                // Dedicated standalone screens (/SchoolsOS/...) or framework screens (/framework?section=...).
                let targetUrl: string | null = null;

                if (currentLabel.includes("self") || currentLabel.includes("self attendance")) {
                  targetUrl = "/SchoolsOS/self-attendance";
                } else if (currentLabel.includes("bus") || currentLabel.includes("transport")) {
                  targetUrl = "/SchoolsOS/transport-bus-attendance";
                } else if (
                  currentLabel.includes("student attendance") ||
                  (currentLabel.includes("attendance") && !currentLabel.includes("bus") && !currentLabel.includes("transport"))
                ) {
                  targetUrl = "/SchoolsOS/student-attendance";
                } else if (currentLabel.includes("student") || currentLabel.includes("student management") || currentLabel.includes("students")) {
                  targetUrl = "/SchoolsOS/student-management";
                } else if (currentLabel.includes("leave")) {
                  targetUrl = "/SchoolsOS/leave-management";
                } else if (currentLabel.includes("diary")) {
                  targetUrl = "/SchoolsOS/teacher-diary";
                } else if (currentLabel.includes("mark")) {
                  targetUrl = "/SchoolsOS/marks-entry-on-the-go";
                } else if (currentLabel.includes("report") || currentLabel.includes("card")) {
                  targetUrl = "/SchoolsOS/digital-report-cards";
                } else if (currentLabel.includes("event") || currentLabel.includes("holiday")) {
                  targetUrl = "/SchoolsOS/events-holidays";
                } else if (currentLabel.includes("timetable") || currentLabel.includes("time-table") || currentLabel.includes("time table")) {
                  targetUrl = "/SchoolsOS/time-table";
                } else if (currentLabel.includes("profile") || currentLabel.includes("settings") || currentLabel.includes("account")) {
                  targetUrl = "/SchoolsOS/profile-settings";
                } else if (currentLabel === "dashboard") {
                  targetUrl = "/SchoolsOS/dashboard";
                } else if (currentLabel.includes("progress") || currentLabel.includes("course")) {
                  targetUrl = "/SchoolsOS/course-progress";
                } else if (currentLabel.includes("circular") || currentLabel.includes("message") || currentLabel.includes("messaging")) {
                  targetUrl = "/framework?section=circular-messages";
                } else if (currentLabel.includes("poll")) {
                  targetUrl = "/framework?section=school-polls";
                }

                if (!targetUrl) {
                  return null;
                }
                return (
                  <Link href={targetUrl}>
                    <button className="group inline-flex items-center gap-1.5 px-5 py-2 sm:py-2.5 rounded-full bg-[#F48120] text-white font-medium text-xs sm:text-sm shadow-sm hover:shadow hover:bg-[#d97018] transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer">
                      <span>Learn More</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </button>
                  </Link>
                );
              })()}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

