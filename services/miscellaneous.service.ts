import { injectable } from 'inversify';

import * as Network from 'expo-network';
import * as ImagePicker from 'expo-image-picker';
import { Alert } from 'react-native';
import IMiscellaneousService from './interfaces/imiscellaneous.service';

@injectable()
export default class MiscellaneousService implements IMiscellaneousService {
  getIpAddress(): Promise<string> {
    return Network.getIpAddressAsync();
  }

  async requestImageLibraryPermission(): Promise<boolean> {
    try {
      //if (Constants.platform?.ios || Constants.platform?.android)
      const { granted } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (granted) {
        return true;
      } else {
        Alert.alert('Sorry, we need permission to access your media library.');
        return false;
      }
    } catch (error) {
      Alert.alert('Sorry, we need permission to access your media library.');
      return false;
    }
  }
}
