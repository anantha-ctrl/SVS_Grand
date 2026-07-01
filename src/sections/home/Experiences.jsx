import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectCoverflow } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';

import SectionTitle from '../../components/ui/SectionTitle';
import LazyImage from '../../components/ui/LazyImage';
import Icon from '../../components/ui/Icon';
import { images } from '../../data/site';

const slides = [
  { img: images.suite, icon: 'bed', title: 'Signature Suites', desc: 'Expansive rooms with skyline views and plush comfort.' },
  { img: images.lobby, icon: 'sparkle', title: 'Grand Lobby', desc: 'A breathtaking arrival that sets the tone for your stay.' },
  { img: images.reception, icon: 'clock', title: 'Concierge 24×7', desc: 'Anticipatory service, whenever you need it.' },
  { img: images.ambience, icon: 'heart', title: 'Ambient Lounge', desc: 'Unwind in warmly lit, elegant social spaces.' },
  { img: images.building, icon: 'location', title: 'Prime Address', desc: 'At the heart of the city, moments from everything.' },
];

export default function Experiences() {
  return (
    <section className="relative py-20 lg:py-28">
      <div className="container-luxe">
        <SectionTitle
          eyebrow="Signature Experiences"
          title="Curated for the Discerning"
          intro="Every corner of SVS Grand is designed to be experienced, not just seen."
        />
      </div>

      <div className="mt-14 lg:mt-16">
        <Swiper
          modules={[Autoplay, Pagination, EffectCoverflow]}
          effect="coverflow"
          grabCursor
          centeredSlides
          loop
          slidesPerView={1.15}
          spaceBetween={20}
          autoplay={{ delay: 3500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          coverflowEffect={{ rotate: 0, stretch: 0, depth: 120, modifier: 2.2, slideShadows: false }}
          breakpoints={{
            640: { slidesPerView: 1.6 },
            1024: { slidesPerView: 2.4 },
            1440: { slidesPerView: 3 },
          }}
          className="!px-6 !pb-16"
        >
          {slides.map((s) => (
            <SwiperSlide key={s.title} className="!h-auto">
              <div className="group relative overflow-hidden rounded-3xl border border-white/10 shadow-luxe">
                <LazyImage
                  src={s.img}
                  alt={s.title}
                  className="aspect-[3/4] w-full sm:aspect-[4/5]"
                  imgClassName="transition-transform duration-[1.4s] ease-luxe group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <span className="glass mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full text-xl text-gold">
                    <Icon name={s.icon} />
                  </span>
                  <h3 className="font-serif text-2xl text-white">{s.title}</h3>
                  <p className="mt-2 text-sm text-mist/75">{s.desc}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
