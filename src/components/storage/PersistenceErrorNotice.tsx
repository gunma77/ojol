import { useState } from 'react';
import { Modal, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PopPressable as Pressable } from '../audio/pop-sound';

interface PersistenceErrorNoticeProps {
  message: string | null;
}

export function PersistenceErrorNotice({ message }: PersistenceErrorNoticeProps) {
  const [visible, setVisible] = useState(false);

  if (!message) {
    return null;
  }

  return (
    <>
      <Pressable
        accessibilityLabel="Lihat masalah penyimpanan"
        accessibilityRole="button"
        onPress={() => setVisible(true)}
        style={styles.noticeButton}>
        <Text style={styles.noticeIcon}>!</Text>
      </Pressable>
      <Modal
        animationType="slide"
        onRequestClose={() => setVisible(false)}
        presentationStyle="fullScreen"
        visible={visible}>
        <SafeAreaView style={styles.page}>
          <View style={styles.header}>
            <Pressable
              accessibilityRole="button"
              onPress={() => setVisible(false)}
              style={styles.backButton}>
              <Text style={styles.backButtonText}>‹ Kembali</Text>
            </Pressable>
            <Text style={styles.eyebrow}>BANTUAN</Text>
          </View>
          <View style={styles.content}>
            <View style={styles.warningIcon}>
              <Text style={styles.warningIconText}>!</Text>
            </View>
            <Text style={styles.title}>Data belum tersimpan</Text>
            <Text style={styles.description}>
              Ada masalah saat menyimpan perubahan di perangkat ini. Progres atau langkah
              terakhirmu mungkin tidak tersimpan jika aplikasi ditutup.
            </Text>
            <Text accessibilityRole="alert" style={styles.errorDetail}>
              {message}
            </Text>
            <Text style={styles.hint}>
              Kamu tetap bisa melanjutkan. Periksa ruang penyimpanan perangkat, lalu coba lagi.
            </Text>
          </View>
          <Pressable
            accessibilityRole="button"
            onPress={() => setVisible(false)}
            style={styles.closeButton}>
            <Text style={styles.closeButtonText}>Mengerti</Text>
          </Pressable>
        </SafeAreaView>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  noticeButton: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: '#fce8e6',
  },
  noticeIcon: {
    color: '#a32020',
    fontSize: 20,
    fontWeight: '900',
  },
  page: {
    flex: 1,
    paddingHorizontal: 24,
    paddingBottom: 16,
    backgroundColor: '#f7f9f7',
  },
  header: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    minHeight: 44,
    justifyContent: 'center',
    paddingRight: 12,
  },
  backButtonText: {
    color: '#38634d',
    fontSize: 15,
    fontWeight: '700',
  },
  eyebrow: {
    color: '#617269',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    gap: 14,
    paddingBottom: 32,
  },
  warningIcon: {
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 28,
    backgroundColor: '#fce8e6',
  },
  warningIconText: {
    color: '#a32020',
    fontSize: 32,
    fontWeight: '900',
  },
  title: {
    color: '#1e2b24',
    fontSize: 26,
    fontWeight: '800',
  },
  description: {
    color: '#59665f',
    fontSize: 16,
    lineHeight: 24,
  },
  errorDetail: {
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#ffffff',
    color: '#a32020',
    fontSize: 13,
    lineHeight: 20,
  },
  hint: {
    color: '#69766e',
    fontSize: 14,
    lineHeight: 21,
  },
  closeButton: {
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: '#177245',
  },
  closeButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '800',
  },
});
