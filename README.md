# MMM-Flume

A MagicMirror² module for displaying water usage data from your Flume Smart Water Monitor.

## Installation

1. Navigate to your MagicMirror's `modules` directory:
```bash
cd ~/MagicMirror/modules
```

2. Clone this repository:
```bash
git clone https://github.com/yourusername/MMM-Flume
```

3. Install dependencies:
```bash
cd MMM-Flume
npm install
```

## Configuration

Add the following configuration to your `config/config.js` file:

```javascript
{
    module: "MMM-Flume",
    position: "top_right",
    config: {
        flumeApiKey: "YOUR_API_KEY",
        flumeUserId: "YOUR_USER_ID",
        flumeDeviceId: "YOUR_DEVICE_ID",
        updateInterval: 300000, // Update every 5 minutes (in milliseconds)
        showDaily: true,       // Show daily water usage
        showHourly: true,      // Show hourly water usage
        maxDays: 7            // Number of days of history to display
    }
}
```

### Configuration Options

| Option | Description | Default |
|--------|-------------|---------|
| `flumeApiKey` | Your Flume API key | Required |
| `flumeUserId` | Your Flume user ID | Required |
| `flumeDeviceId` | Your Flume device ID | Required |
| `updateInterval` | How often to update the data (in milliseconds) | 300000 (5 minutes) |
| `showDaily` | Whether to show daily water usage | true |
| `showHourly` | Whether to show hourly water usage | true |
| `maxDays` | Number of days of history to display | 7 |

## Getting Your Flume Credentials

1. Create a Flume API account at https://portal.flumewater.com
2. Get your API credentials from your account settings
3. Find your User ID and Device ID in your account information

## Screenshots

[Add screenshots here when available]

## Updating

To update the module to the latest version:

```bash
cd ~/MagicMirror/modules/MMM-Flume
git pull
npm install
```

## Contributing

Feel free to submit issues and pull requests!

## License

MIT License 