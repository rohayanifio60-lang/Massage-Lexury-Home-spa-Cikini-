import { useState } from 'react';
import { BookingSection } from './components/BookingSection';
import { HeroSection } from './components/HeroSection';
import { LocationFooter } from './components/LocationFooter';
import { Navbar } from './components/Navbar';
import { ProtocolAndTherapistsSection } from './components/ProtocolAndTherapistsSection';
import { SanctuaryGallerySection } from './components/SanctuaryGallerySection';
import { TreatmentMenuSection } from './components/TreatmentMenuSection';
import {
  DurationMinutes,
  SPA_TREATMENTS,
  SpaTreatment,
  TreatmentCategory,
} from './data/spaData';
import { BookingFormInput, TherapistGenderPreference } from './utils/spaBooking';

function scrollToBooking() {
  const el = document.getElementById('reservasi');
  el?.scrollIntoView({ behavior: 'smooth' });
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<TreatmentCategory>('Semua');
  const [previewDuration, setPreviewDuration] = useState<DurationMinutes>(90);

  const [bookingForm, setBookingForm] = useState<BookingFormInput>({
    treatmentId: SPA_TREATMENTS[0].id,
    duration: 90,
    addonIds: [],
    therapistGender: 'Wanita',
    clientName: '',
    clientPhone: '',
    bookingDate: '',
    bookingTime: '14:00',
    address: '',
  });

  const handleSelectTreatment = (treatment: SpaTreatment, duration: DurationMinutes) => {
    setBookingForm((prev) => ({
      ...prev,
      treatmentId: treatment.id,
      duration,
    }));
    scrollToBooking();
  };

  const handleSelectTherapistGender = (gender: TherapistGenderPreference) => {
    setBookingForm((prev) => ({
      ...prev,
      therapistGender: gender,
    }));
    scrollToBooking();
  };

  const handleToggleAddonFromMenu = (addonId: string) => {
    setBookingForm((prev) => {
      const exists = prev.addonIds.includes(addonId);
      return {
        ...prev,
        addonIds: exists
          ? prev.addonIds.filter((id) => id !== addonId)
          : [...prev.addonIds, addonId],
      };
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6FAFD] text-[#0E2A47]">
      <Navbar onBookClick={scrollToBooking} />

      <main className="flex-1">
        <HeroSection onPrimaryAction={scrollToBooking} />

        <TreatmentMenuSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          previewDuration={previewDuration}
          onPreviewDurationChange={setPreviewDuration}
          selectedTreatmentId={bookingForm.treatmentId}
          selectedAddonIds={bookingForm.addonIds}
          onSelectTreatment={handleSelectTreatment}
          onToggleAddon={handleToggleAddonFromMenu}
        />

        <SanctuaryGallerySection />

        <ProtocolAndTherapistsSection
          selectedGender={bookingForm.therapistGender}
          onSelectTherapistGender={handleSelectTherapistGender}
        />

        <BookingSection formState={bookingForm} onChange={setBookingForm} />
      </main>

      <LocationFooter />
    </div>
  );
}
