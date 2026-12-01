const {
  withAppBuildGradle,
  withProjectBuildGradle,
} = require('expo/config-plugins');

const marker = '// Configure libc++ for Android CMake targets.';
const appMarker = '// Configure libc++ for React Native codegen CMake targets.';
const cmakeArguments = [
  '-DCMAKE_ANDROID_STL_TYPE=c++_shared',
  '-DCMAKE_CXX_STANDARD_LIBRARIES=-lc++_shared -latomic -lm',
];

function withAndroidCxxSharedStl(config) {
  config = withProjectBuildGradle(config, (config) => {
    if (!config.modResults.contents.includes(marker)) {
      config.modResults.contents += `

${marker}
subprojects { subproject ->
  def configureCmakeStl = {
    def android = subproject.extensions.findByName('android')
    def cmake = android?.defaultConfig?.externalNativeBuild?.cmake
    if (cmake != null) {
      [
        '${cmakeArguments[0]}',
        '${cmakeArguments[1]}',
      ].each { argument ->
        if (!cmake.arguments.contains(argument)) {
          cmake.arguments.add(argument)
        }
      }
    }
  }

  subproject.plugins.withId('com.android.library') {
    configureCmakeStl()
  }
  subproject.plugins.withId('com.android.application') {
    configureCmakeStl()
  }
}
`;
    }

    return config;
  });

  return withAppBuildGradle(config, (config) => {
    if (!config.modResults.contents.includes(appMarker)) {
      config.modResults.contents += `

${appMarker}
android {
  defaultConfig {
    externalNativeBuild {
      cmake {
        arguments '${cmakeArguments[0]}', '${cmakeArguments[1]}'
      }
    }
  }
}
`;
    }

    return config;
  });
}

module.exports = withAndroidCxxSharedStl;
