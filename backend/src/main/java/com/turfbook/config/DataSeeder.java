package com.turfbook.config;

import com.turfbook.model.Turf;
import com.turfbook.model.User;
import com.turfbook.enums.Role;
import com.turfbook.repository.TurfRepository;
import com.turfbook.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired private UserRepository userRepository;
    @Autowired private TurfRepository turfRepository;
    @Autowired private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        seedAdmin();
        seedTurfs();
    }

    private void seedAdmin() {
        if (!userRepository.existsByEmail("admin@turf.com")) {
            User admin = new User();
            admin.setName("Admin");
            admin.setEmail("admin@turf.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole(Role.ADMIN);
            userRepository.save(admin);
            System.out.println("✅ Admin user created: admin@turf.com / admin123");
        }
    }

    private void seedTurfs() {
        if (turfRepository.count() > 0) return;

        Object[][] turfsData = {
            {"Green Arena", "RS Puram, Coimbatore", "football", 800.0,
             "Professional football turf with FIFA-standard artificial grass and floodlights for night games.",
             "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=800&q=80",
             "[\"Floodlights\",\"Changing Rooms\",\"Parking\",\"Water Station\"]", 4.8},
            {"Cricket Hub", "Peelamedu, Coimbatore", "cricket", 1200.0,
             "Top-class cricket ground with maintained pitch, practice nets, and professional umpires available.",
             "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&q=80",
             "[\"Pitch Net\",\"Floodlights\",\"Pavilion\",\"Parking\",\"Refreshments\"]", 4.6},
            {"Smash Court", "Gandhipuram, Coimbatore", "tennis", 600.0,
             "Hard court tennis facility with professional equipment, ball machine, and on-site coaching.",
             "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=800&q=80",
             "[\"Ball Machine\",\"Coach Available\",\"Cafeteria\",\"Parking\"]", 4.5},
            {"Premier Ground", "Saravanampatti, Coimbatore", "football", 1000.0,
             "Large 7-a-side football turf with premium artificial grass and excellent drainage system.",
             "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=800&q=80",
             "[\"Floodlights\",\"Changing Rooms\",\"Cafeteria\",\"First Aid\",\"Parking\"]", 4.7},
            {"Badminton Zone", "Saibaba Colony, Coimbatore", "badminton", 400.0,
             "Indoor badminton courts with wooden flooring, AC hall, and shuttle equipment on rent.",
             "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800&q=80",
             "[\"AC Hall\",\"Equipment Rental\",\"Parking\",\"Refreshments\"]", 4.4},
            {"Power Pitch", "Vadavalli, Coimbatore", "football", 700.0,
             "5-a-side football turf, perfect for quick matches. Affordable and well-maintained.",
             "https://images.unsplash.com/photo-1570498839593-e565b39455fc?w=800&q=80",
             "[\"Floodlights\",\"Changing Rooms\",\"Water Station\"]", 4.3},
        };

        for (Object[] data : turfsData) {
            Turf turf = new Turf();
            turf.setName((String) data[0]);
            turf.setLocation((String) data[1]);
            turf.setSport((String) data[2]);
            turf.setPricePerHour((Double) data[3]);
            turf.setDescription((String) data[4]);
            turf.setImageUrl((String) data[5]);
            turf.setAmenities((String) data[6]);
            turf.setRating((Double) data[7]);
            turfRepository.save(turf);
        }
        System.out.println("✅ Seeded 6 sample turfs");
    }
}
