import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { createServer } from "http";
import { Server } from "socket.io";

async function startServer() {
  const app = express();
  const PORT = 3000;
  const httpServer = createServer(app);
  
  const io = new Server(httpServer, {
    cors: {
      origin: "*",
    }
  });

  let rides: Record<string, any> = {};
  let activeDrivers = new Set<string>();

  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    // Driver Events
    socket.on("driver_online", () => {
      activeDrivers.add(socket.id);
      io.emit("active_drivers_count", activeDrivers.size);
    });

    socket.on("driver_offline", () => {
      activeDrivers.delete(socket.id);
      io.emit("active_drivers_count", activeDrivers.size);
    });

    // Rider Events
    socket.on("request_ride", (data) => {
       const rideId = Date.now().toString();
       rides[rideId] = {
         id: rideId,
         riderId: socket.id,
         driverId: null,
         status: 'finding',
         origin: data.origin || [37.7749, -122.4194],
         destination: data.destination || [37.795, -122.393],
         price: data.price || "$10.80",
         time: data.time || "12 min",
         distance: data.distance || "3 mi",
       };
       // Broadcast to all drivers
       io.emit("ride_requested", rides[rideId]);
       // Confirm to rider
       socket.emit("ride_requested_confirm", rides[rideId]);
       
       // PROTOTYPE FEATURE: Auto-simulate a driver if no real drivers are online
       if (activeDrivers.size === 0) {
         setTimeout(() => {
           if (rides[rideId] && rides[rideId].status === 'finding') {
             rides[rideId].driverId = 'simulated-driver-id';
             rides[rideId].status = 'arriving';
             io.to(rides[rideId].riderId).emit("ride_status_update", rides[rideId]);
             
             // Simulate driver waiting after 4 seconds
             setTimeout(() => {
               if (rides[rideId] && rides[rideId].status === 'arriving') {
                 rides[rideId].status = 'arrived';
                 io.to(rides[rideId].riderId).emit("ride_status_update", rides[rideId]);
                 
                 // Simulate trip starting after 3 seconds
                 setTimeout(() => {
                    if (rides[rideId] && rides[rideId].status === 'arrived') {
                      rides[rideId].status = 'driving';
                      io.to(rides[rideId].riderId).emit("ride_status_update", rides[rideId]);
                      
                      // Simulate trip completing after 6 seconds
                      setTimeout(() => {
                         if (rides[rideId] && rides[rideId].status === 'driving') {
                           rides[rideId].status = 'completed';
                           io.to(rides[rideId].riderId).emit("ride_status_update", rides[rideId]);
                         }
                      }, 6000);
                    }
                 }, 3000);
               }
             }, 4000);
           }
         }, 3000); // Wait 3s before simulated driver accepts
       }
    });

    socket.on("accept_ride", (rideId) => {
       if (rides[rideId] && rides[rideId].status === 'finding') {
         rides[rideId].driverId = socket.id;
         rides[rideId].status = 'arriving';
         io.to(rides[rideId].riderId).emit("ride_status_update", rides[rideId]);
         socket.emit("ride_accepted_confirm", rides[rideId]);
         io.emit("ride_taken", rideId); // broadcast that this ride is no longer available
       }
    });

    socket.on("update_ride_status", ({rideId, status}) => {
       if (rides[rideId]) {
         rides[rideId].status = status;
         io.to(rides[rideId].riderId).emit("ride_status_update", rides[rideId]);
         
         // If completed, clean up eventually, but keep it for a bit
         if (status === 'completed') {
           setTimeout(() => {
             delete rides[rideId];
           }, 60000); // clear after 1 minute
         }
       }
    });

    socket.on("disconnect", () => {
      activeDrivers.delete(socket.id);
      io.emit("active_drivers_count", activeDrivers.size);
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
