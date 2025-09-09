import Image from 'next/image'
import Link from 'next/link'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faSoap,
  faTshirt,
  faTruck,
  faQuoteLeft,
  faQuoteRight,
  faStar,
  faClock,
  faShieldAlt,
  faMobileAlt,
  faDownload,
  faCheckCircle,
  faUsers,
  faAward,
  faLeaf,
} from '@fortawesome/free-solid-svg-icons'
import ThemeDrawer from '../components/ThemeDrawer'
import WhiteShirt from '../app/images/white-elegant-shirt.png'
import StackedShirt from '../app/images/stacked_shirt.png'

export default function Home() {
  return (
    <div className='min-h-screen bg-[var(--background)] text-[var(--foreground)]'>
      {/* Header */}
      <header className='absolute top-0 left-0 right-0 z-30 flex justify-between items-center p-6'>
        <div className='flex items-center gap-4'>
          {/* <Image src='/next.svg' alt='CleanPulse Logo' width={40} height={40} /> */}
          <h1 className='text-xl font-bold text-white'>CleanPulse</h1>
        </div>
        <nav className='hidden md:flex items-center gap-8'>
          <a
            href='#home'
            className='text-white hover:text-[var(--accent)] transition-colors'
          >
            Home
          </a>
          <a
            href='#services'
            className='text-white hover:text-[var(--accent)] transition-colors'
          >
            Services
          </a>
          <a
            href='#about'
            className='text-white hover:text-[var(--accent)] transition-colors'
          >
            About
          </a>
          <a
            href='#mobile-app'
            className='text-white hover:text-[var(--accent)] transition-colors'
          >
            Mobile App
          </a>
          <a
            href='#contact'
            className='text-white hover:text-[var(--accent)] transition-colors'
          >
            Contact
          </a>
        </nav>
        <div className='flex items-center gap-4'>
          <a href='#mobile-app'>
            <button className='bg-white text-black px-4 py-2 rounded hover:bg-gray-100 transition-colors'>
              Download App
            </button>
          </a>
          <ThemeDrawer />
        </div>
      </header>

      {/* Hero Section */}
      <section
        className='min-h-screen md:h-screen px-4 md:px-6 text-center flex flex-col justify-center relative'
        style={{
          background:
            'linear-gradient(40deg, var(--primary) 50%, var(--background) 75%)',
        }}
      >
        <div className='w-80 md:w-80 flex flex-col z-10 gap-0.2 absolute md:absolute top-1/4 md:top-2/7 left-1/2 md:left-1/3 transform -translate-x-1/2 -translate-y-1/2 md:transform md:-translate-x-1/2 md:-translate-y-1/2'>
          <div className='w-full'>
            <FontAwesomeIcon
              icon={faQuoteLeft}
              className='text-[10px] w-[20px] h-[20px]'
            />
          </div>
          <div className='text-sm md:text-md font-semibold italic'>
            Tough Stains?, we will make your clothes flawless
          </div>
          <div className='w-full flex justify-end'>
            <FontAwesomeIcon
              icon={faQuoteRight}
              className='text-[10px] w-[20px] h-[20px]'
            />
          </div>
        </div>

        <div className='w-80 md:w-80 z-10 flex flex-col gap-0.2 absolute md:absolute top-1/3 md:top-1/2 left-1/2 md:left-7/10 transform -translate-x-1/2 -translate-y-1/2 md:transform md:-translate-x-1/2 md:-translate-y-1/2'>
          <div className='w-full'>
            <FontAwesomeIcon
              icon={faQuoteLeft}
              className='text-[10px] w-[20px] h-[20px]'
            />
          </div>
          <div className='text-sm md:text-md font-semibold italic'>
            We will handle any stain - Guaranteed Removal.
          </div>
          <div className='w-full flex justify-end'>
            <FontAwesomeIcon
              icon={faQuoteRight}
              className='text-[10px] w-[20px] h-[20px]'
            />
          </div>
        </div>

        <div className='pb-4 w-32 md:w-40 h-auto rounded-xl bg-[var(--secondary)] flex flex-col justify-center items-center absolute md:absolute top-3/4 md:top-8/10 left-1/2 md:left-9/10 transform -translate-x-1/2 -translate-y-1/2 md:transform md:-translate-x-1/2 md:-translate-y-1/2'>
          <Image
            src={StackedShirt}
            alt='White Shirt'
            width={80}
            height={80}
            className='md:w-[100px] md:h-[100px]'
          />
          <p className='text-3xl md:text-5xl font-semibold'>2.7k</p>
          <span className='text-xs md:text-sm'>
            We will make your clothes flawless
          </span>
        </div>

        <div className='w-auto md:w-auto rounded-xl flex flex-col gap-0.2 absolute md:absolute top-1/2 md:top-7/10 p-2 md:p-4 left-1/2 md:left-1/6 transform -translate-x-1/2 -translate-y-1/2 md:transform md:-translate-x-1/2 md:-translate-y-1/2'>
          <div className='flex flex-row gap-0.5 justify-center md:justify-start'>
            <FontAwesomeIcon
              icon={faStar}
              className='w-[20px] h-[20px] md:w-[30px] md:h-[30px] text-yellow-400'
            />
            <FontAwesomeIcon
              icon={faStar}
              className='w-[20px] h-[20px] md:w-[30px] md:h-[30px] text-yellow-400'
            />
            <FontAwesomeIcon
              icon={faStar}
              className='w-[20px] h-[20px] md:w-[30px] md:h-[30px] text-yellow-400'
            />
            <FontAwesomeIcon
              icon={faStar}
              className='w-[20px] h-[20px] md:w-[30px] md:h-[30px] text-yellow-400'
            />
            <FontAwesomeIcon
              icon={faStar}
              className='w-[20px] h-[20px] md:w-[30px] md:h-[30px] text-yellow-400'
            />
          </div>

          <p className='text-2xl md:text-5xl mb-1 md:mb-2 text-white font-semibold text-center md:text-left'>
            Elevate Your Clean
          </p>
          <p className='text-2xl md:text-5xl mb-1 md:mb-2 text-white font-semibold text-center md:text-left'>
            Next Level Laundry
          </p>
          <p className='text-2xl md:text-5xl mb-1 md:mb-2 text-white font-semibold text-center md:text-left'>
            New Standard of
          </p>
          <p className='text-3xl md:text-6xl text-white font-semibold text-center md:text-left'>
            Freshness
          </p>
        </div>

        <Image
          src={WhiteShirt}
          alt='CleanPulse Logo'
          className='w-2/3 md:w-1/3 mx-auto mild-float'
        />

        {/* <h2 className='text-4xl md:text-6xl font-bold mb-6'>
          Professional Laundry Services at Your Doorstep
        </h2>
        <p className='text-xl mb-8 max-w-2xl mx-auto'>
          Experience clean, fresh clothes with our advanced laundry technology
          and convenient pickup/delivery service.
        </p> */}
        {/* <div className='flex gap-4 justify-center flex-col sm:flex-row'>
          <Link href='/register'>
            <button className='bg-[var(--primary)] text-[var(--background)] px-8 py-3 rounded-lg hover:bg-[var(--accent)] font-semibold'>
              Get Started
            </button>
          </Link>
          <Link href='#services'>
            <button className='border border-[var(--primary)] text-[var(--primary)] px-8 py-3 rounded-lg hover:bg-[var(--primary)] hover:text-[var(--background)] font-semibold'>
              Our Services
            </button>
          </Link>
        </div> */}
      </section>

      {/* Services Section */}
      <section
        id='services'
        className='py-20 px-6 bg-gradient-to-b from-[var(--background)] to-[var(--secondary)]'
      >
        <div className='max-w-6xl mx-auto'>
          <div className='text-center mb-16'>
            <h3 className='text-4xl font-bold mb-4'>
              Professional Laundry Services
            </h3>
            <p className='text-xl text-[var(--foreground)] max-w-3xl mx-auto'>
              From everyday wear to special occasions, we handle all your
              laundry needs with care and precision
            </p>
          </div>

          <div className='grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16'>
            <div className='bg-[var(--background)] p-8 rounded-xl border border-[var(--foreground)] text-center hover:shadow-lg transition-all duration-300 hover:scale-105'>
              <div className='bg-[var(--primary)] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6'>
                <FontAwesomeIcon
                  icon={faSoap}
                  size='2x'
                  className='text-[var(--background)]'
                />
              </div>
              <h4 className='text-xl font-semibold mb-3'>Wash & Fold</h4>
              <p className='text-[var(--foreground)]'>
                Professional washing and folding for your everyday laundry with
                eco-friendly detergents
              </p>
            </div>

            <div className='bg-[var(--background)] p-8 rounded-xl border border-[var(--foreground)] text-center hover:shadow-lg transition-all duration-300 hover:scale-105'>
              <div className='bg-[var(--primary)] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6'>
                <FontAwesomeIcon
                  icon={faTshirt}
                  size='2x'
                  className='text-[var(--background)]'
                />
              </div>
              <h4 className='text-xl font-semibold mb-3'>Dry Cleaning</h4>
              <p className='text-[var(--foreground)]'>
                Expert dry cleaning for delicate fabrics, suits, and special
                garments
              </p>
            </div>

            <div className='bg-[var(--background)] p-8 rounded-xl border border-[var(--foreground)] text-center hover:shadow-lg transition-all duration-300 hover:scale-105'>
              <div className='bg-[var(--primary)] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6'>
                <FontAwesomeIcon
                  icon={faClock}
                  size='2x'
                  className='text-[var(--background)]'
                />
              </div>
              <h4 className='text-xl font-semibold mb-3'>Express Service</h4>
              <p className='text-[var(--foreground)]'>
                Same-day and 24-hour rush service for when you need it done
                yesterday
              </p>
            </div>

            <div className='bg-[var(--background)] p-8 rounded-xl border border-[var(--foreground)] text-center hover:shadow-lg transition-all duration-300 hover:scale-105'>
              <div className='bg-[var(--primary)] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6'>
                <FontAwesomeIcon
                  icon={faTruck}
                  size='2x'
                  className='text-[var(--background)]'
                />
              </div>
              <h4 className='text-xl font-semibold mb-3'>Doorstep Service</h4>
              <p className='text-[var(--foreground)]'>
                Free pickup and delivery within 2 hours of your preferred time
                slot
              </p>
            </div>
          </div>

          {/* Additional Features */}
          <div className='grid md:grid-cols-3 gap-8'>
            <div className='text-center'>
              <div className='bg-[var(--primary)] w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4'>
                <FontAwesomeIcon
                  icon={faShieldAlt}
                  className='text-[var(--background)]'
                />
              </div>
              <h5 className='font-semibold mb-2'>Stain Protection</h5>
              <p className='text-sm text-[var(--foreground)]'>
                Advanced stain removal and fabric protection treatments
              </p>
            </div>

            <div className='text-center'>
              <div className='bg-[var(--primary)] w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4'>
                <FontAwesomeIcon
                  icon={faLeaf}
                  className='text-[var(--background)]'
                />
              </div>
              <h5 className='font-semibold mb-2'>Eco-Friendly</h5>
              <p className='text-sm text-[var(--foreground)]'>
                Biodegradable detergents and water-saving technology
              </p>
            </div>

            <div className='text-center'>
              <div className='bg-[var(--primary)] w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4'>
                <FontAwesomeIcon
                  icon={faCheckCircle}
                  className='text-[var(--background)]'
                />
              </div>
              <h5 className='font-semibold mb-2'>Quality Guarantee</h5>
              <p className='text-sm text-[var(--foreground)]'>
                100% satisfaction guarantee on all our services
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className='py-20 px-6 bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] text-white'>
        <div className='max-w-6xl mx-auto'>
          <div className='grid lg:grid-cols-2 gap-12 items-center'>
            <div>
              <h3 className='text-4xl font-bold mb-6'>
                Why Choose CleanPulse?
              </h3>
              <p className='text-xl leading-relaxed mb-8'>
                We're not just another laundry service – we're your personal
                clothing care experts. With over 5 years of experience and
                thousands of satisfied customers, we've perfected the art of
                making your clothes look and feel amazing.
              </p>

              <div className='grid grid-cols-2 gap-6 mb-8'>
                <div className='flex items-center gap-3'>
                  <FontAwesomeIcon icon={faUsers} className='text-2xl' />
                  <div>
                    <div className='font-semibold'>10,000+</div>
                    <div className='text-sm opacity-90'>Happy Customers</div>
                  </div>
                </div>

                <div className='flex items-center gap-3'>
                  <FontAwesomeIcon icon={faAward} className='text-2xl' />
                  <div>
                    <div className='font-semibold'>5-Star</div>
                    <div className='text-sm opacity-90'>Average Rating</div>
                  </div>
                </div>

                <div className='flex items-center gap-3'>
                  <FontAwesomeIcon icon={faClock} className='text-2xl' />
                  <div>
                    <div className='font-semibold'>24/7</div>
                    <div className='text-sm opacity-90'>Service Available</div>
                  </div>
                </div>

                <div className='flex items-center gap-3'>
                  <FontAwesomeIcon icon={faLeaf} className='text-2xl' />
                  <div>
                    <div className='font-semibold'>100%</div>
                    <div className='text-sm opacity-90'>Eco-Friendly</div>
                  </div>
                </div>
              </div>

              <div className='bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6'>
                <h4 className='text-xl font-semibold mb-3'>Our Promise</h4>
                <p className='opacity-90'>
                  Every garment is treated with the same care we'd give our own
                  clothes. From stubborn stains to delicate fabrics, we use
                  cutting-edge technology and time-tested techniques to deliver
                  perfection every time.
                </p>
              </div>
            </div>

            <div className='text-center lg:text-right'>
              <div className='bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-8 mb-6'>
                <h4 className='text-2xl font-semibold mb-4'>
                  What Our Customers Say
                </h4>
                <blockquote className='text-lg italic mb-4'>
                  "CleanPulse has transformed how I handle laundry. No more
                  weekends wasted at the laundromat – everything comes back
                  perfectly clean and fresh!"
                </blockquote>
                <div className='flex items-center justify-center lg:justify-end gap-1 mb-2'>
                  {[...Array(5)].map((_, i) => (
                    <FontAwesomeIcon
                      key={i}
                      icon={faStar}
                      className='text-yellow-400'
                    />
                  ))}
                </div>
                <cite className='text-sm opacity-75'>
                  - Sarah Johnson, Regular Customer
                </cite>
              </div>

              <div className='grid grid-cols-3 gap-4'>
                <div className='bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-4 text-center'>
                  <div className='text-2xl font-bold'>99%</div>
                  <div className='text-sm opacity-90'>Satisfaction</div>
                </div>
                <div className='bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-4 text-center'>
                  <div className='text-2xl font-bold'>48h</div>
                  <div className='text-sm opacity-90'>Fast Service</div>
                </div>
                <div className='bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-4 text-center'>
                  <div className='text-2xl font-bold'>0%</div>
                  <div className='text-sm opacity-90'>Damage Rate</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile App Download Section */}
      <section id='mobile-app' className='py-20 px-6 bg-[var(--background)]'>
        <div className='max-w-6xl mx-auto'>
          <div className='grid lg:grid-cols-2 gap-12 items-center'>
            <div>
              <h3 className='text-4xl font-bold mb-6'>
                Download Our Mobile App
              </h3>
              <p className='text-xl text-[var(--foreground)] mb-8'>
                Take control of your laundry experience with our user-friendly
                mobile app. Schedule pickups, track orders, and get real-time
                updates – all from your phone!
              </p>

              <div className='space-y-4 mb-8'>
                <div className='flex items-center gap-4'>
                  <div className='bg-[var(--primary)] w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0'>
                    <FontAwesomeIcon
                      icon={faMobileAlt}
                      className='text-[var(--background)]'
                    />
                  </div>
                  <div>
                    <h4 className='font-semibold'>Easy Scheduling</h4>
                    <p className='text-sm text-[var(--foreground)]'>
                      Book pickups and deliveries with just a few taps
                    </p>
                  </div>
                </div>

                <div className='flex items-center gap-4'>
                  <div className='bg-[var(--primary)] w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0'>
                    <FontAwesomeIcon
                      icon={faClock}
                      className='text-[var(--background)]'
                    />
                  </div>
                  <div>
                    <h4 className='font-semibold'>Real-time Tracking</h4>
                    <p className='text-sm text-[var(--foreground)]'>
                      Track your laundry status and get delivery notifications
                    </p>
                  </div>
                </div>

                <div className='flex items-center gap-4'>
                  <div className='bg-[var(--primary)] w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0'>
                    <FontAwesomeIcon
                      icon={faCheckCircle}
                      className='text-[var(--background)]'
                    />
                  </div>
                  <div>
                    <h4 className='font-semibold'>Quality Assurance</h4>
                    <p className='text-sm text-[var(--foreground)]'>
                      Review and approve your laundry before final delivery
                    </p>
                  </div>
                </div>
              </div>

              <div className='flex flex-col sm:flex-row gap-4'>
                <button className='bg-[var(--foreground)] text-[var(--background)] px-8 py-4 rounded-lg hover:bg-[var(--secondary)] transition-colors flex items-center justify-center gap-3 font-semibold'>
                  <FontAwesomeIcon icon={faDownload} />
                  Download for iOS
                </button>
                <button className='bg-[var(--primary)] text-[var(--background)] px-8 py-4 rounded-lg hover:bg-[var(--accent)] transition-colors flex items-center justify-center gap-3 font-semibold'>
                  <FontAwesomeIcon icon={faDownload} />
                  Download for Android
                </button>
              </div>
            </div>

            <div className='text-center lg:text-right'>
              <div className='bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] rounded-2xl p-8 text-white mb-6'>
                <h4 className='text-2xl font-semibold mb-4'>App Features</h4>
                <div className='grid grid-cols-2 gap-4 text-sm'>
                  <div className='flex items-center gap-2'>
                    <FontAwesomeIcon
                      icon={faCheckCircle}
                      className='text-green-300'
                    />
                    <span>Instant Booking</span>
                  </div>
                  <div className='flex items-center gap-2'>
                    <FontAwesomeIcon
                      icon={faCheckCircle}
                      className='text-green-300'
                    />
                    <span>Live Updates</span>
                  </div>
                  <div className='flex items-center gap-2'>
                    <FontAwesomeIcon
                      icon={faCheckCircle}
                      className='text-green-300'
                    />
                    <span>Payment Integration</span>
                  </div>
                  <div className='flex items-center gap-2'>
                    <FontAwesomeIcon
                      icon={faCheckCircle}
                      className='text-green-300'
                    />
                    <span>Customer Support</span>
                  </div>
                  <div className='flex items-center gap-2'>
                    <FontAwesomeIcon
                      icon={faCheckCircle}
                      className='text-green-300'
                    />
                    <span>Order History</span>
                  </div>
                  <div className='flex items-center gap-2'>
                    <FontAwesomeIcon
                      icon={faCheckCircle}
                      className='text-green-300'
                    />
                    <span>Referral Program</span>
                  </div>
                </div>
              </div>

              <div className='bg-[var(--secondary)] rounded-xl p-6'>
                <div className='flex items-center justify-center gap-4 mb-4'>
                  <div className='text-center'>
                    <div className='text-3xl font-bold text-[var(--primary)]'>
                      4.9
                    </div>
                    <div className='flex gap-1 justify-center'>
                      {[...Array(5)].map((_, i) => (
                        <FontAwesomeIcon
                          key={i}
                          icon={faStar}
                          className='text-yellow-400 text-sm'
                        />
                      ))}
                    </div>
                    <div className='text-xs text-[var(--foreground)] mt-1'>
                      App Store
                    </div>
                  </div>
                  <div className='text-center'>
                    <div className='text-3xl font-bold text-[var(--primary)]'>
                      4.8
                    </div>
                    <div className='flex gap-1 justify-center'>
                      {[...Array(5)].map((_, i) => (
                        <FontAwesomeIcon
                          key={i}
                          icon={faStar}
                          className='text-yellow-400 text-sm'
                        />
                      ))}
                    </div>
                    <div className='text-xs text-[var(--foreground)] mt-1'>
                      Google Play
                    </div>
                  </div>
                </div>
                <p className='text-center text-sm text-[var(--foreground)]'>
                  Join thousands of satisfied customers who love our app!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className='py-8 px-6 bg-[var(--background)] border-t border-[var(--foreground)]'>
        <div className='max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center'>
          <div className='flex items-center gap-4 mb-4 md:mb-0'>
            <Image
              src='/next.svg'
              alt='CleanPulse Logo'
              width={32}
              height={32}
            />
            <span className='font-semibold'>CleanPulse Laundry</span>
          </div>
          <div className='flex gap-6'>
            <a
              href='#'
              className='text-[var(--primary)] hover:text-[var(--accent)]'
            >
              Privacy Policy
            </a>
            <a
              href='#'
              className='text-[var(--primary)] hover:text-[var(--accent)]'
            >
              Terms of Service
            </a>
            <a
              href='#'
              className='text-[var(--primary)] hover:text-[var(--accent)]'
            >
              Contact Us
            </a>
          </div>
        </div>
        <div className='text-center mt-4 text-sm text-[var(--secondary)]'>
          © 2024 CleanPulse Laundry. All rights reserved.
        </div>
      </footer>
    </div>
  )
}
