export default {
  expo: {
    name: "TaskManagerApp",
    slug: "task-manager-app",
    version: "1.0.0",
    orientation: "portrait",
    userInterfaceStyle: "light",
    splash: {
      resizeMode: "contain",
      backgroundColor: "#bbbcc4ff"
    },
    ios: {
      supportsTablet: true,
      bundleIdentifier: "com.taskmanager.app"
    },
    android: {
      adaptiveIcon: {
        backgroundColor: "#c0c1c9ff"
      },
      package: "com.taskmanager.app"
    }
  }
};
