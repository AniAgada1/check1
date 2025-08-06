import { MarketStatus } from '../types/stock';

class MarketStatusService {
  private getMarketTime(timezone: string): Date {
    return new Date(new Date().toLocaleString("en-US", { timeZone: timezone }));
  }

  private formatTime(date: Date): string {
    return date.toLocaleTimeString('he-IL', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    });
  }

  private getTimeUntil(targetTime: Date): string {
    const now = new Date();
    const diff = targetTime.getTime() - now.getTime();
    
    if (diff <= 0) return '00:00:00';
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }

  private isUSMarketOpen(): { isOpen: boolean; nextEvent: 'open' | 'close'; nextEventTime: Date } {
    const nyTime = this.getMarketTime("America/New_York");
    const currentDay = nyTime.getDay(); // 0 = Sunday, 6 = Saturday
    const currentHour = nyTime.getHours();
    const currentMinute = nyTime.getMinutes();
    const currentTime = currentHour * 60 + currentMinute;
    
    // Market hours: 9:30 AM - 4:00 PM ET, Monday-Friday
    const marketOpen = 9 * 60 + 30; // 9:30 AM
    const marketClose = 16 * 60; // 4:00 PM
    
    // Weekend
    if (currentDay === 0 || currentDay === 6) {
      // Next Monday 9:30 AM
      const nextMonday = new Date();
      nextMonday.setTime(nyTime.getTime());
      const daysUntilMonday = currentDay === 0 ? 1 : 2; // Sunday = 1 day, Saturday = 2 days
      nextMonday.setDate(nyTime.getDate() + daysUntilMonday);
      nextMonday.setHours(9, 30, 0, 0);
      
      return {
        isOpen: false,
        nextEvent: 'open',
        nextEventTime: new Date(nextMonday.getTime() + (nyTime.getTimezoneOffset() - nextMonday.getTimezoneOffset()) * 60000)
      };
    }
    
    // Weekday
    if (currentTime >= marketOpen && currentTime < marketClose) {
      // Market is open, next event is close today
      const closeTime = new Date();
      closeTime.setTime(nyTime.getTime());
      closeTime.setHours(16, 0, 0, 0);
      
      return {
        isOpen: true,
        nextEvent: 'close',
        nextEventTime: new Date(closeTime.getTime() + (nyTime.getTimezoneOffset() - closeTime.getTimezoneOffset()) * 60000)
      };
    } else if (currentTime < marketOpen) {
      // Before market open today
      const openTime = new Date();
      openTime.setTime(nyTime.getTime());
      openTime.setHours(9, 30, 0, 0);
      
      return {
        isOpen: false,
        nextEvent: 'open',
        nextEventTime: new Date(openTime.getTime() + (nyTime.getTimezoneOffset() - openTime.getTimezoneOffset()) * 60000)
      };
    } else {
      // After market close, next open is tomorrow (or Monday if Friday)
      const nextOpen = new Date();
      nextOpen.setTime(nyTime.getTime());
      if (currentDay === 5) { // Friday
        nextOpen.setDate(nyTime.getDate() + 3); // Monday
      } else {
        nextOpen.setDate(nyTime.getDate() + 1); // Tomorrow
      }
      nextOpen.setHours(9, 30, 0, 0);
      
      return {
        isOpen: false,
        nextEvent: 'open',
        nextEventTime: new Date(nextOpen.getTime() + (nyTime.getTimezoneOffset() - nextOpen.getTimezoneOffset()) * 60000)
      };
    }
  }

  private isIsraeliMarketOpen(): { isOpen: boolean; nextEvent: 'open' | 'close'; nextEventTime: Date } {
    const israelTime = this.getMarketTime("Asia/Jerusalem");
    const currentDay = israelTime.getDay(); // 0 = Sunday, 6 = Saturday
    const currentHour = israelTime.getHours();
    const currentMinute = israelTime.getMinutes();
    const currentTime = currentHour * 60 + currentMinute;
    
    // Israeli market hours: 9:00 AM - 5:30 PM IST, Sunday-Thursday
    const marketOpen = 9 * 60; // 9:00 AM
    const marketClose = 17 * 60 + 30; // 5:30 PM
    
    // Friday or Saturday
    if (currentDay === 5 || currentDay === 6) {
      // Next Sunday 9:00 AM
      const nextSunday = new Date();
      nextSunday.setTime(israelTime.getTime());
      const daysUntilSunday = currentDay === 5 ? 2 : 1; // Friday = 2 days, Saturday = 1 day
      nextSunday.setDate(israelTime.getDate() + daysUntilSunday);
      nextSunday.setHours(9, 0, 0, 0);
      
      return {
        isOpen: false,
        nextEvent: 'open',
        nextEventTime: new Date(nextSunday.getTime() + (israelTime.getTimezoneOffset() - nextSunday.getTimezoneOffset()) * 60000)
      };
    }
    
    // Sunday-Thursday
    if (currentTime >= marketOpen && currentTime < marketClose) {
      // Market is open
      const closeTime = new Date();
      closeTime.setTime(israelTime.getTime());
      closeTime.setHours(17, 30, 0, 0);
      
      return {
        isOpen: true,
        nextEvent: 'close',
        nextEventTime: new Date(closeTime.getTime() + (israelTime.getTimezoneOffset() - closeTime.getTimezoneOffset()) * 60000)
      };
    } else if (currentTime < marketOpen) {
      // Before market open today
      const openTime = new Date();
      openTime.setTime(israelTime.getTime());
      openTime.setHours(9, 0, 0, 0);
      
      return {
        isOpen: false,
        nextEvent: 'open',
        nextEventTime: new Date(openTime.getTime() + (israelTime.getTimezoneOffset() - openTime.getTimezoneOffset()) * 60000)
      };
    } else {
      // After market close
      const nextOpen = new Date();
      nextOpen.setTime(israelTime.getTime());
      if (currentDay === 4) { // Thursday
        nextOpen.setDate(israelTime.getDate() + 3); // Sunday
      } else {
        nextOpen.setDate(israelTime.getDate() + 1); // Tomorrow
      }
      nextOpen.setHours(9, 0, 0, 0);
      
      return {
        isOpen: false,
        nextEvent: 'open',
        nextEventTime: new Date(nextOpen.getTime() + (israelTime.getTimezoneOffset() - nextOpen.getTimezoneOffset()) * 60000)
      };
    }
  }

  getMarketStatuses(): MarketStatus[] {
    const usStatus = this.isUSMarketOpen();
    const israelStatus = this.isIsraeliMarketOpen();
    
    const usTime = this.getMarketTime("America/New_York");
    const israelTime = this.getMarketTime("Asia/Jerusalem");
    
    return [
      {
        name: 'בורסת ארה"ב',
        isOpen: usStatus.isOpen,
        nextEvent: usStatus.nextEvent,
        timeUntilEvent: this.getTimeUntil(usStatus.nextEventTime),
        timezone: 'ET',
        currentTime: this.formatTime(usTime)
      },
      {
        name: 'בורסת ישראל',
        isOpen: israelStatus.isOpen,
        nextEvent: israelStatus.nextEvent,
        timeUntilEvent: this.getTimeUntil(israelStatus.nextEventTime),
        timezone: 'IST',
        currentTime: this.formatTime(israelTime)
      }
    ];
  }
}

export const marketStatusService = new MarketStatusService();