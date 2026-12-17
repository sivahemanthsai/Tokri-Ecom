package com.tokri.config;

import com.tokri.entity.Product;
import com.tokri.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import java.util.List;

// Adds sample products the first time the app runs
@Component
public class DataSeeder implements CommandLineRunner {
    private final ProductRepository products;

    public DataSeeder(ProductRepository products) {
        this.products = products;
    }

    @Override
    public void run(String... args) {
        if (products.count() > 0) return;
        products.saveAll(List.of(
            new Product("Cutting chai mug", "A stout ceramic mug sized for one strong chai between lectures.", "Kitchen", "249", 25, "/img/mug.svg"),
            new Product("Steel tiffin", "Two-tier lunch box with a locking clip. Survives hostel life.", "Kitchen", "449", 15, "/img/tiffin.svg"),
            new Product("Copper bottle", "One litre hammered copper bottle for your desk.", "Kitchen", "699", 10, "/img/bottle.svg"),
            new Product("Dot grid notebook", "192 pages of 100 gsm paper that takes fountain pen ink.", "Study", "199", 40, "/img/notebook.svg"),
            new Product("Desk lamp", "Adjustable metal lamp for the night before the exam.", "Study", "899", 8, "/img/lamp.svg"),
            new Product("Pencil set", "Six graphite pencils from 2H to 4B, for notes and diagrams.", "Study", "149", 50, "/img/pencils.svg"),
            new Product("Jute tote", "Wide jute bag that fits a laptop, two books and groceries.", "Carry", "349", 30, "/img/tote.svg"),
            new Product("Canvas backpack", "Twenty litre backpack with a padded 15 inch laptop sleeve.", "Carry", "1299", 12, "/img/backpack.svg"),
            new Product("Coin pouch", "Small zip pouch for change, earphones and pen drives.", "Carry", "179", 3, "/img/pouch.svg"),
            new Product("Terracotta planter", "Hand-thrown pot with drainage. Plant included.", "Room", "329", 18, "/img/planter.svg"),
            new Product("Soy wax candle", "Sandalwood candle with about 30 hours of burn time.", "Room", "399", 20, "/img/candle.svg"),
            new Product("Alarm clock", "Twin-bell clock for people who snooze their phone.", "Room", "549", 0, "/img/clock.svg")
        ));
    }
}
