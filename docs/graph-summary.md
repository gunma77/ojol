# Ringkasan graf jalan Bandung

Dibangun dari 555 fitur LineString pada `src/data/maps/bandung-roads.json`.

- Simpul: **728**
- Ruas berarah: **1794**
- Fitur sumber dengan properti OSM `oneway`: **0**; fitur yang secara eksplisit satu arah: **0**.
- Sumber saat ini tidak memuat properti `oneway`; graf memakai dua arah sebagai fallback, sehingga status satu arah sebenarnya belum dapat dipastikan dari data ini. Skrip memakai arah geometri OSM untuk tag `yes`/`1`/`true`, dan membaliknya untuk `-1` jika tag tersebut tersedia.
- Simpul persimpangan dikenali dari koordinat yang dipakai beberapa fitur jalan berbeda; ujung fitur selalu menjadi simpul. Titik lama di tengah ruas dapat ditambahkan sebagai simpul jangkar.
- ID simpul deterministik berdasarkan koordinat; ID ruas deterministik berdasarkan fitur, bagian, dan arah.

## Pemetaan simpul level lama

Titik Gedung Merdeka berada pada ruas Jalan Asia Afrika; generator menyisipkannya pada geometri jalan agar koordinat level lama tetap tersedia sebagai simpul.

| Lokasi | Koordinat lama | ID graf | Koordinat graf | Selisih koordinat (m) | Cara pemetaan |
|---|---|---|---|---:|---|
| Alun-Alun Bandung | [107.6071950, -6.9211421] | n_b8a6e71c25ab | [107.6071950, -6.9211421] | 0.00 | koordinat OSM tersedia; jarak ke geometri jalan 0.00 m |
| Gedung Merdeka | [107.6091850, -6.9213810] | n_52c38fd85576 | [107.6091850, -6.9213810] | 0.00 | disisipkan pada geometri jalan terdekat; jarak ke geometri jalan 0.01 m |
| Simpang Braga | [107.6098267, -6.9214610] | n_106f4d0d4e17 | [107.6098267, -6.9214610] | 0.00 | koordinat OSM tersedia; jarak ke geometri jalan 0.00 m |
| Simpang Banceuy | [107.6064585, -6.9210512] | n_fb82a8642071 | [107.6064585, -6.9210512] | 0.00 | koordinat OSM tersedia; jarak ke geometri jalan 0.00 m |
| Simpang ABC | [107.6066765, -6.9189704] | n_b1c7e97e4e2b | [107.6066765, -6.9189704] | 0.00 | koordinat OSM tersedia; jarak ke geometri jalan 0.00 m |

## Simpul

| ID | Koordinat [lng, lat] | Nama jalan yang bertemu | Ruas keluar | Alias level lama |
|---|---|---|---:|---|
| n_5101a027ec99 | [107.5982824, -6.9187314] | Jalan Ence Azis | 1 | — |
| n_0f69c7bea709 | [107.5983366, -6.9201020] | Jalan Jendral Sudirman | 1 | — |
| n_721268ea2a49 | [107.5984551, -6.9163007] | Jalan Kebon Jati | 1 | — |
| n_eba057a7b80a | [107.5984717, -6.9214196] | Jalan Cibadak | 1 | — |
| n_4c9d719a5fb0 | [107.5985679, -6.9225334] | Jalan Karanganyar | 1 | — |
| n_d8edfe8e2e0b | [107.5986744, -6.9232626] | Jalan Kalipah Apo | 1 | — |
| n_4ac8145b3ec7 | [107.6012638, -6.9178488] | Jalan Rd Kartabrata | 1 | — |
| n_c6dafc8179ba | [107.6013042, -6.9172934] | Jalan Belakang Pasar | 1 | — |
| n_53debf2023ff | [107.6016748, -6.9262880] | Gang Lebe | 1 | — |
| n_4e1c397fa2b9 | [107.6018212, -6.9212337] | — | 1 | — |
| n_1c9cf0b3e18f | [107.6018624, -6.9198330] | Jalan Haji Pahruroji | 1 | — |
| n_6975b8741c76 | [107.6020049, -6.9263351] | Gang Lebe | 3 | — |
| n_4d3d07c0f281 | [107.6020152, -6.9253199] | Gang Awi Wulung | 1 | — |
| n_fbaec23944eb | [107.6020376, -6.9237023] | — | 2 | — |
| n_56ad45e6e9c1 | [107.6020380, -6.9240098] | — | 1 | — |
| n_e7593d813deb | [107.6020393, -6.9209612] | — | 1 | — |
| n_a45f42fc580f | [107.6020428, -6.9236488] | — | 2 | — |
| n_4a3ed80d8cbf | [107.6020521, -6.9236200] | Jalan Kalipah Apo | 3 | — |
| n_a133f47260c5 | [107.6020741, -6.9257481] | — | 3 | — |
| n_343f046dfc8f | [107.6020840, -6.9218316] | Jalan Cibadak, Jalan Dulatip | 3 | — |
| n_650427c66848 | [107.6020970, -6.9215452] | Jalan Dulatip | 3 | — |
| n_ac1c7806d05c | [107.6021143, -6.9213187] | Jalan Dulatip | 3 | — |
| n_3a3cb97c9deb | [107.6021253, -6.9212565] | Jalan Dulatip | 3 | — |
| n_f97bb8155303 | [107.6021366, -6.9205489] | Jalan Dulatip, Jalan Jendral Sudirman | 3 | — |
| n_753aa61b2c4a | [107.6021776, -6.9253840] | Gang Awi Wulung | 3 | — |
| n_2fdbfd208139 | [107.6022008, -6.9161702] | Jalan Dulatip, Jalan Kebon Jati, Jalan Suniaraja | 3 | — |
| n_3bcac6976268 | [107.6022018, -6.9198269] | Jalan Dulatip, Jalan Haji Pahruroji | 4 | — |
| n_7d57eb0ed611 | [107.6022266, -6.9205616] | Jalan Dulatip, Jalan Jendral Sudirman | 3 | — |
| n_1091617dd72c | [107.6022467, -6.9192771] | Jalan Dulatip, Jalan Ence Azis | 3 | — |
| n_4638e0f51487 | [107.6022483, -6.9184762] | Jalan Dulatip, Jalan Haji Durasid | 3 | — |
| n_4e8077dc78f5 | [107.6022521, -6.9179396] | Jalan Dulatip | 3 | — |
| n_97e2bb49e9ec | [107.6022525, -6.9178836] | Jalan Dulatip, Jalan Rd Kartabrata | 3 | — |
| n_897fe9db838b | [107.6022556, -6.9173444] | Jalan Belakang Pasar, Jalan Dulatip | 4 | — |
| n_988007eb2996 | [107.6022731, -6.9229042] | Jalan Karanganyar | 2 | — |
| n_c69ef7565490 | [107.6023183, -6.9247281] | — | 1 | — |
| n_7d3c0818a821 | [107.6023308, -6.9161540] | Jalan Suniaraja | 3 | — |
| n_2462e09743ab | [107.6023723, -6.9150451] | — | 3 | — |
| n_af1b7ac1220b | [107.6023873, -6.9229209] | Jalan Karanganyar | 2 | — |
| n_feb087253d7a | [107.6023983, -6.9149621] | — | 1 | — |
| n_e209e6c56de3 | [107.6024318, -6.9254545] | Gang Awi Wulung | 3 | — |
| n_fec89235493a | [107.6024325, -6.9161432] | Jalan Suniaraja | 2 | — |
| n_bc96bd0829d6 | [107.6025257, -6.9153453] | — | 3 | — |
| n_df520ae94bcc | [107.6025299, -6.9270351] | Jalan Kebon Manggu | 1 | — |
| n_2fabf65a9f60 | [107.6025309, -6.9236743] | Jalan Kalipah Apo | 2 | — |
| n_26bbc027600f | [107.6025481, -6.9161309] | Jalan Suniaraja | 3 | — |
| n_de72fc5e8b21 | [107.6025617, -6.9155021] | — | 3 | — |
| n_2343ccc81255 | [107.6025822, -6.9263536] | Gang Lebe, Jalan Kebon Manggu | 3 | — |
| n_2377cbef30c1 | [107.6026229, -6.9201349] | — | 1 | — |
| n_6cec204c4c37 | [107.6026417, -6.9179276] | — | 1 | — |
| n_f4ba41a0c1b8 | [107.6026558, -6.9153515] | Jalan Stasiun Selatan | 2 | — |
| n_bcdaf9538801 | [107.6026588, -6.9254894] | Gang Awi Wulung, Jalan Kebon Manggu | 4 | — |
| n_5272d78d7391 | [107.6026719, -6.9236930] | Jalan Kalipah Apo | 2 | — |
| n_0508362b3f70 | [107.6026736, -6.9247358] | Jalan Kebon Manggu | 3 | — |
| n_ab5bd5ac19d4 | [107.6027061, -6.9219046] | Gang Abuya, Jalan Cibadak | 3 | — |
| n_5a433d5404d2 | [107.6027081, -6.9161200] | Jalan Stasiun Selatan, Jalan Suniaraja | 3 | — |
| n_9dc743b1570c | [107.6027218, -6.9244343] | Jalan Kebon Manggu | 3 | — |
| n_e9bae178ebe1 | [107.6027260, -6.9155152] | Jalan Stasiun Selatan | 3 | — |
| n_db8559bdd45a | [107.6027423, -6.9210629] | — | 1 | — |
| n_fba3fc4afdb0 | [107.6027436, -6.9213845] | — | 3 | — |
| n_5092739963f5 | [107.6027437, -6.9169385] | — | 1 | — |
| n_67db16f33dd5 | [107.6027471, -6.9198457] | Jalan Haji Pahruroji | 2 | — |
| n_d92fc8b7256e | [107.6027954, -6.9237228] | Jalan Kebon Manggu | 2 | — |
| n_3c9df0373bab | [107.6027975, -6.9237048] | Jalan Kalipah Apo, Jalan Kebon Manggu | 4 | — |
| n_59bdafb888a9 | [107.6028431, -6.9229750] | Gang Abuya, Jalan Karanganyar | 4 | — |
| n_a4486351afab | [107.6031079, -6.9160834] | Jalan Pasar Barat, Jalan Suniaraja | 3 | — |
| n_c62e81493002 | [107.6031287, -6.9178641] | Jalan Pasar Barat, Jalan Pasar Selatan | 2 | — |
| n_b2ac779c8309 | [107.6031360, -6.9206667] | Jalan Jendral Sudirman, Jalan Tamim | 3 | — |
| n_e3c945926846 | [107.6031588, -6.9167866] | Jalan Pasar Barat | 3 | — |
| n_e93f91fa333e | [107.6031641, -6.9173826] | Jalan Belakang Pasar, Jalan Pasar Barat | 3 | — |
| n_59a5d006eeb7 | [107.6031809, -6.9169600] | Jalan Pasar Barat, Jalan Pasar Utara | 3 | — |
| n_7eeb2e4d0f72 | [107.6032063, -6.9155192] | — | 1 | — |
| n_6856344b2f67 | [107.6032228, -6.9201962] | Jalan Tamim | 3 | — |
| n_a0aff0bc3043 | [107.6032374, -6.9198615] | Jalan Haji Pahruroji, Jalan Tamim | 3 | — |
| n_618d6b671d9e | [107.6032450, -6.9197805] | Jalan Haji Pahruroji, Jalan Tamim | 3 | — |
| n_37c2276b1017 | [107.6032594, -6.9193826] | Jalan Mayor Sunarya K, Jalan Tamim | 3 | — |
| n_3701fa46953f | [107.6032600, -6.9160638] | Jalan Suniaraja | 3 | — |
| n_4000a407b832 | [107.6032658, -6.9230290] | Jalan Karanganyar, Jalan Kote | 3 | — |
| n_e8fc8c879a8b | [107.6033009, -6.9190530] | Jalan Tamim | 3 | — |
| n_4d0f3290ee27 | [107.6033542, -6.9257894] | Gang Awi Wulung | 1 | — |
| n_fd38e7184c7e | [107.6033603, -6.9255657] | Gang Awi Wulung | 4 | — |
| n_9fa4dda19b7c | [107.6033667, -6.9219810] | Jalan Cibadak, Jalan Kote | 4 | — |
| n_17c8def345b5 | [107.6033797, -6.9185471] | Jalan Haji Durasid, Jalan Tamim | 3 | — |
| n_c57a28266702 | [107.6034051, -6.9213688] | Jalan Kote | 3 | — |
| n_d681e8b3a14f | [107.6034762, -6.9207089] | Jalan Jendral Sudirman, Jalan Kote | 3 | — |
| n_ed629100205e | [107.6034772, -6.9249011] | — | 1 | — |
| n_2cf7da963a03 | [107.6034842, -6.9237850] | Jalan Kalipah Apo | 3 | — |
| n_95c4990939af | [107.6035010, -6.9180350] | Jalan Pasar Selatan, Jalan Tamim | 3 | — |
| n_a9cc5a2cdda0 | [107.6035269, -6.9241490] | — | 1 | — |
| n_dcffdee10c0a | [107.6036892, -6.9256076] | Gang Awi Wulung | 2 | — |
| n_1ad5a4b5a065 | [107.6036918, -6.9271992] | Jalan Otto Iskandardinata | 1 | — |
| n_a551d0e70edc | [107.6037807, -6.9256072] | Gang Awi Wulung, Jalan Otto Iskandardinata | 3 | — |
| n_f897c110e188 | [107.6037853, -6.9255254] | Jalan Kautamaan Istri, Jalan Otto Iskandardinata | 3 | — |
| n_88c9bc9cba34 | [107.6038465, -6.9245138] | Jalan Otto Iskandardinata | 3 | — |
| n_54ddedd1d77b | [107.6038778, -6.9239323] | Jalan Otto Iskandardinata, Jalan Simpang | 3 | — |
| n_47b7ae99a522 | [107.6038843, -6.9238302] | Jalan Kalipah Apo, Jalan Otto Iskandardinata | 3 | — |
| n_1a54ee3a44cf | [107.6039303, -6.9231867] | Jalan Kepatihan, Jalan Otto Iskandardinata | 3 | — |
| n_cf0684b10157 | [107.6039369, -6.9231152] | Jalan Karanganyar, Jalan Kepatihan, Jalan Otto Iskandardinata | 4 | — |
| n_29272c854acc | [107.6040208, -6.9220583] | Jalan Cibadak, Jalan Dalem Kaum, Jalan Otto Iskandardinata | 4 | — |
| n_e439dc338784 | [107.6040864, -6.9220682] | Jalan Dalem Kaum | 2 | — |
| n_a670fb914434 | [107.6041077, -6.9207850] | Jalan Asia Afrika, Jalan Jendral Sudirman, Jalan Otto Iskandardinata | 4 | — |
| n_726f4d5ccfb3 | [107.6041829, -6.9198332] | Jalan Haji Pahruroji, Jalan Otto Iskandardinata | 3 | — |
| n_121447a672ae | [107.6041935, -6.9196695] | Jalan Otto Iskandardinata | 3 | — |
| n_2f3cc07b03cc | [107.6042084, -6.9194647] | Jalan Mayor Sunarya K, Jalan Otto Iskandardinata | 3 | — |
| n_b2a8ee6ace2c | [107.6042248, -6.9192265] | Jalan Haji Sarif, Jalan Otto Iskandardinata | 3 | — |
| n_f338d4b3aae1 | [107.6042335, -6.9191016] | Jalan Otto Iskandardinata | 3 | — |
| n_95d3834f6ab0 | [107.6042621, -6.9182725] | Jalan Otto Iskandardinata, Jalan Pasar Selatan | 4 | — |
| n_028920be1699 | [107.6042773, -6.9184683] | Jalan Otto Iskandardinata | 3 | — |
| n_7286aeb1b4eb | [107.6042912, -6.9272485] | Jalan Ciguriang | 1 | — |
| n_92db2d96772f | [107.6043145, -6.9182885] | Jalan ABC, Jalan Otto Iskandardinata, Jalan Pasar Selatan | 4 | — |
| n_89e12ded4b8e | [107.6043667, -6.9170693] | Jalan Otto Iskandardinata, Jalan Pasar Utara | 3 | — |
| n_893d0407d5eb | [107.6043719, -6.9232692] | — | 1 | — |
| n_4d8f018f8059 | [107.6043719, -6.9260939] | Jalan Ciguriang | 3 | — |
| n_dc8f09d777de | [107.6043817, -6.9231916] | Jalan Kepatihan | 3 | — |
| n_47024e083b4a | [107.6043831, -6.9174360] | Jalan Otto Iskandardinata, Jalan Pecinan Lama | 3 | — |
| n_05f551c0ab54 | [107.6043892, -6.9258930] | Jalan Ciguriang | 2 | — |
| n_52139c89badc | [107.6044025, -6.9266658] | Jalan Ciguriang | 3 | — |
| n_f109f70939f8 | [107.6044137, -6.9168437] | Jalan Otto Iskandardinata | 3 | — |
| n_7c33ae63b15c | [107.6044234, -6.9255782] | Jalan Ciguriang, Jalan Kautamaan Istri | 4 | — |
| n_0312ad6aa200 | [107.6044351, -6.9254479] | Jalan Ciguriang | 3 | — |
| n_053c4d5e4699 | [107.6044388, -6.9196881] | — | 2 | — |
| n_4792318d7526 | [107.6044797, -6.9255402] | Jalan Kautamaan Istri | 2 | — |
| n_52796a8bf824 | [107.6045054, -6.9158364] | Jalan Otto Iskandardinata, Jalan Suniaraja | 4 | — |
| n_4deef5da3af7 | [107.6045460, -6.9153572] | Jalan Otto Iskandardinata | 2 | — |
| n_b5ab1301ce89 | [107.6045485, -6.9239963] | Jalan Simpang | 3 | — |
| n_a459b236bad8 | [107.6045544, -6.9232125] | Jalan Kepatihan | 3 | — |
| n_af2e9404baad | [107.6045555, -6.9246708] | Jalan Ciguriang | 3 | — |
| n_51e767c8ad48 | [107.6045587, -6.9231712] | Jalan Kepatihan | 4 | — |
| n_ef7360d8bafe | [107.6045857, -6.9254929] | Jalan Kautamaan Istri | 3 | — |
| n_ca9404f8be15 | [107.6045889, -6.9148224] | Jalan Otto Iskandardinata | 1 | — |
| n_398cde2ac63b | [107.6046364, -6.9232220] | Jalan Kepatihan | 4 | — |
| n_4c732af709d0 | [107.6046415, -6.9231755] | Jalan Kepatihan | 3 | — |
| n_035d3ca83fd6 | [107.6046451, -6.9169232] | — | 1 | — |
| n_fbdfc0644c16 | [107.6046607, -6.9192488] | Jalan Haji Sarif | 3 | — |
| n_bc84f7748b5c | [107.6047211, -6.9221510] | Jalan Dalem Kaum | 3 | — |
| n_53665d34c520 | [107.6047325, -6.9240345] | Jalan Ciguriang | 2 | — |
| n_0836411d4b94 | [107.6047349, -6.9240112] | Jalan Ciguriang, Jalan Simpang | 3 | — |
| n_c2f83ebb08b7 | [107.6047996, -6.9187025] | — | 1 | — |
| n_9adb4a581f1a | [107.6048398, -6.9184569] | Jalan ABC | 2 | — |
| n_b5379da7ce4d | [107.6048691, -6.9240261] | Jalan Simpang | 3 | — |
| n_9ee3adc65a2d | [107.6048854, -6.9238794] | — | 1 | — |
| n_e1ebe0b64457 | [107.6049333, -6.9267157] | — | 2 | — |
| n_9205698ba61c | [107.6049783, -6.9255274] | Gang Darmawinata, Jalan Kautamaan Istri | 3 | — |
| n_a7f90b99a80f | [107.6049839, -6.9254771] | Gang Darmawinata | 2 | — |
| n_3c23c12f9b4a | [107.6050311, -6.9267271] | — | 1 | — |
| n_08421afc3d8e | [107.6050575, -6.9247086] | Gang Darmawinata | 3 | — |
| n_298c25de3022 | [107.6050750, -6.9208966] | Jalan Alkateri, Jalan Asia Afrika | 3 | — |
| n_8970b2888bcf | [107.6051074, -6.9263077] | — | 2 | — |
| n_f612361169d3 | [107.6051537, -6.9258734] | — | 1 | — |
| n_0c3874ae9765 | [107.6051720, -6.9240549] | Jalan Simpang | 3 | — |
| n_4c81165bc29a | [107.6051729, -6.9240229] | — | 2 | — |
| n_b1b81b30c817 | [107.6051741, -6.9237986] | — | 1 | — |
| n_347b296798e8 | [107.6051875, -6.9255544] | Jalan Kautamaan Istri | 3 | — |
| n_43de68709046 | [107.6051923, -6.9198747] | Jalan Alkateri | 3 | — |
| n_230bd6386dd0 | [107.6052156, -6.9242454] | — | 1 | — |
| n_126f3806e9bd | [107.6052260, -6.9157035] | Gang Suniaraja, Jalan Suniaraja | 3 | — |
| n_93b74013c96f | [107.6052387, -6.9193465] | Jalan Alkateri, Jalan Haji Sarif | 3 | — |
| n_31aeae3927fe | [107.6052418, -6.9246680] | — | 3 | — |
| n_7631cb27fc9b | [107.6052475, -6.9260767] | — | 1 | — |
| n_64938511c966 | [107.6053793, -6.9170319] | — | 2 | — |
| n_5c334dd209cd | [107.6054285, -6.9170197] | Gang Suniaraja | 3 | — |
| n_6f70ffad133d | [107.6054461, -6.9186544] | Gang Suniaraja, Jalan ABC, Jalan Alkateri | 4 | — |
| n_995b0484509e | [107.6055271, -6.9246642] | Gang Ereh | 3 | — |
| n_8ede16d6dfb9 | [107.6055816, -6.9156321] | Jalan Suniaraja | 3 | — |
| n_dbe771bc685c | [107.6056264, -6.9159017] | — | 2 | — |
| n_b1fb6b4b4184 | [107.6056316, -6.9173998] | Gang Suniaraja, Jalan Pecinan Lama | 4 | — |
| n_96560a0eae9a | [107.6056498, -6.9241277] | Gang Ereh | 2 | — |
| n_4981ec5d96a0 | [107.6056539, -6.9263590] | — | 3 | — |
| n_637dd7315919 | [107.6056571, -6.9240991] | Gang Ereh, Jalan Simpang | 3 | — |
| n_893e3fc7a0de | [107.6056578, -6.9260182] | — | 1 | — |
| n_7d13ec0956b9 | [107.6056968, -6.9256284] | Jalan Kautamaan Istri | 3 | — |
| n_31e1ef29de06 | [107.6057341, -6.9181396] | Gang Cikapundung, Gang Suniaraja | 3 | — |
| n_9bad7a5546a5 | [107.6057906, -6.9265080] | — | 1 | — |
| n_df0e33cd7eee | [107.6059322, -6.9209936] | Jalan Asia Afrika | 3 | — |
| n_d972c7112234 | [107.6059386, -6.9209270] | — | 2 | — |
| n_7c46c005ae03 | [107.6059454, -6.9273849] | Jalan Dewi Sartika | 1 | — |
| n_8f7c938d3b51 | [107.6059861, -6.9155367] | Jalan Suniaraja | 2 | — |
| n_ba0aae41e684 | [107.6059951, -6.9265345] | Jalan Dewi Sartika | 3 | — |
| n_4fce4f768e08 | [107.6060102, -6.9263830] | Jalan Dewi Sartika | 3 | — |
| n_f117c8e79eec | [107.6060764, -6.9256868] | Jalan Dewi Sartika, Jalan Kautamaan Istri | 4 | — |
| n_3a75a8922125 | [107.6061071, -6.9164738] | — | 2 | — |
| n_34815f0ebb6a | [107.6061369, -6.9233592] | Jalan Kepatihan | 2 | — |
| n_d2b6e0dc253e | [107.6061378, -6.9250253] | Gang Ereh, Jalan Dewi Sartika | 3 | — |
| n_e7f71fa45c17 | [107.6061781, -6.9234160] | Jalan Kepatihan | 2 | — |
| n_6903682cf85a | [107.6061807, -6.9164983] | Jalan Banceuy | 3 | — |
| n_1846dc537c88 | [107.6062028, -6.9223577] | Jalan Dalem Kaum | 2 | — |
| n_7f933464411a | [107.6062071, -6.9243260] | Jalan Dewi Sartika | 3 | — |
| n_d5aba8966f74 | [107.6062185, -6.9202708] | — | 1 | — |
| n_fb1e0537277d | [107.6062448, -6.9241528] | Jalan Dewi Sartika, Jalan Simpang | 3 | — |
| n_b64160662b8d | [107.6062485, -6.9228875] | — | 1 | — |
| n_5c15bf36c02e | [107.6063064, -6.9235364] | Jalan Dewi Sartika, Jalan Kepatihan | 3 | — |
| n_953522e868cf | [107.6063193, -6.9173781] | Gang Banceuy, Jalan Banceuy, Jalan Pecinan Lama | 4 | — |
| n_a3744af2c7fd | [107.6063195, -6.9228970] | Jalan Dewi Sartika, Jalan Kepatihan | 3 | — |
| n_83f95e6ad7f2 | [107.6063398, -6.9201273] | — | 2 | — |
| n_381c6c2be048 | [107.6063426, -6.9225633] | Jalan Dewi Sartika | 2 | — |
| n_6761e196cdad | [107.6063964, -6.9223969] | Jalan Dalem Kaum, Jalan Dewi Sartika | 3 | — |
| n_2f39e0d6d4ad | [107.6064066, -6.9149399] | Jalan Stasiun Timur | 1 | — |
| n_6a6b0a773638 | [107.6064167, -6.9208902] | — | 2 | — |
| n_37107a737ea0 | [107.6064269, -6.9177836] | Jalan Banceuy | 3 | — |
| n_4944a71bac84 | [107.6064448, -6.9224162] | Jalan Dalem Kaum, Jalan Dewi Sartika | 2 | — |
| n_fb82a8642071 | [107.6064585, -6.9210512] | Jalan Asia Afrika, Jalan Banceuy | 3 | Simpang Banceuy |
| n_24f945fab589 | [107.6064774, -6.9208936] | Jalan Banceuy | 3 | — |
| n_df00d6cc1639 | [107.6064947, -6.9161623] | Jalan Banceuy | 3 | — |
| n_54b7ed91430e | [107.6065203, -6.9224203] | Jalan Dalem Kaum, Jalan Dewi Sartika | 3 | — |
| n_c17781fc1aab | [107.6065387, -6.9182135] | Gang Cikapundung, Jalan Banceuy | 4 | — |
| n_b1e764f551a9 | [107.6065406, -6.9203592] | Jalan Banceuy | 3 | — |
| n_d48afd65c261 | [107.6065499, -6.9154703] | Jalan Banceuy, Jalan Suniaraja | 3 | — |
| n_9fa95a4b0ab4 | [107.6065589, -6.9257695] | Jalan Kautamaan Istri | 3 | — |
| n_0739e24ee5cd | [107.6065698, -6.9201300] | Jalan Banceuy | 3 | — |
| n_2fd5a7f7315e | [107.6065812, -6.9200148] | Jalan Banceuy, Jalan Belakang Factory | 3 | — |
| n_23baa5088755 | [107.6066268, -6.9203680] | — | 2 | — |
| n_b1c7e97e4e2b | [107.6066765, -6.9189704] | Jalan ABC, Jalan Banceuy | 4 | Simpang ABC |
| n_ece3c444887e | [107.6067936, -6.9176916] | — | 1 | — |
| n_2f4c2ddd9608 | [107.6067968, -6.9232954] | — | 3 | — |
| n_fa12f8e3c3b8 | [107.6068323, -6.9172545] | Gang Banceuy, Jalan Pecinan Lama | 3 | — |
| n_7e14e2b43452 | [107.6068592, -6.9162118] | — | 1 | — |
| n_5ed10fea9711 | [107.6068839, -6.9182511] | Gang Cikapundung | 3 | — |
| n_548df1d953f0 | [107.6069008, -6.9211076] | Jalan Asia Afrika | 2 | — |
| n_f471caeade2f | [107.6069090, -6.9153005] | Jalan Stasiun Timur | 2 | — |
| n_24c5dc7f538a | [107.6069279, -6.9237249] | — | 2 | — |
| n_05cccd06b81a | [107.6069634, -6.9260042] | — | 1 | — |
| n_155a8bccde9e | [107.6069652, -6.9237286] | — | 2 | — |
| n_2fa2418240a1 | [107.6069655, -6.9157276] | — | 1 | — |
| n_28e762b2c11c | [107.6069655, -6.9169811] | Jalan Pecinan Lama | 1 | — |
| n_acc813edad5e | [107.6069686, -6.9154807] | Jalan Suniaraja | 3 | — |
| n_d9a23b164521 | [107.6069871, -6.9211172] | Jalan Asia Afrika | 3 | — |
| n_a58a42f4304d | [107.6070224, -6.9209145] | — | 3 | — |
| n_2e2c31f24c71 | [107.6070389, -6.9227917] | — | 3 | — |
| n_af83713cec40 | [107.6070401, -6.9200676] | Jalan Belakang Factory | 3 | — |
| n_ae74fa346c73 | [107.6070487, -6.9244777] | — | 3 | — |
| n_cddde7853ef9 | [107.6070513, -6.9225800] | — | 2 | — |
| n_7414aa33ad83 | [107.6070558, -6.9274889] | Jalan Balonggede | 1 | — |
| n_c1ab3b9becd1 | [107.6070620, -6.9224762] | Jalan Dalem Kaum | 3 | — |
| n_98af47b67ccf | [107.6070906, -6.9195131] | — | 3 | — |
| n_704bd1c235c8 | [107.6070939, -6.9182701] | Gang Cikapundung | 3 | — |
| n_1962dc40f15b | [107.6070945, -6.9151362] | Jalan Perintis Kemerdekaan, Jalan Stasiun Timur | 3 | — |
| n_659bd7c6dc24 | [107.6071153, -6.9190859] | — | 3 | — |
| n_8bc11adb9ace | [107.6071157, -6.9154839] | Jalan Suniaraja | 2 | — |
| n_9d0d681b7fee | [107.6071189, -6.9153116] | Jalan Perintis Kemerdekaan | 2 | — |
| n_47dc93cfd4eb | [107.6071304, -6.9189661] | Jalan ABC | 3 | — |
| n_24760710b3df | [107.6071309, -6.9211347] | Jalan Asia Afrika | 2 | — |
| n_c9fe4e5933ca | [107.6071391, -6.9258274] | Jalan Balonggede, Jalan Kautamaan Istri, Jalan Sasak Gantung | 4 | — |
| n_23e3ec548c07 | [107.6071709, -6.9211388] | Jalan Asia Afrika | 3 | — |
| n_37911b1acdb4 | [107.6071765, -6.9182801] | Gang Cikapundung | 3 | — |
| n_af88df2e287a | [107.6071890, -6.9233380] | — | 3 | — |
| n_12a4d32b822a | [107.6071931, -6.9145156] | Jalan Perintis Kemerdekaan | 1 | — |
| n_b8a6e71c25ab | [107.6071950, -6.9211421] | Jalan Asia Afrika | 3 | Alun-Alun Bandung |
| n_442ac003c0da | [107.6072042, -6.9202275] | — | 1 | — |
| n_795955a2da6d | [107.6072432, -6.9211493] | Jalan Asia Afrika | 3 | — |
| n_bb503122775e | [107.6072583, -6.9210446] | — | 2 | — |
| n_0c99efe1a9f9 | [107.6072639, -6.9210097] | — | 3 | — |
| n_d3c08a03fe34 | [107.6072674, -6.9248198] | Gang Disan, Jalan Balonggede | 3 | — |
| n_8bb3ebaee830 | [107.6072757, -6.9175705] | — | 2 | — |
| n_d0b01dc865f3 | [107.6072989, -6.9244695] | Jalan Balonggede | 3 | — |
| n_3c903bfcbab4 | [107.6073053, -6.9154939] | Jalan Suniaraja | 2 | — |
| n_39f9f890269e | [107.6073093, -6.9154423] | Jalan Perintis Kemerdekaan | 2 | — |
| n_a13259e3ec87 | [107.6073093, -6.9243478] | Jalan Balonggede | 3 | — |
| n_ca525c9936b7 | [107.6073534, -6.9201796] | — | 2 | — |
| n_de01911fa3fa | [107.6073570, -6.9202422] | — | 4 | — |
| n_88a074fee2b0 | [107.6073646, -6.9208820] | — | 2 | — |
| n_f07ca9c95ec0 | [107.6073664, -6.9204346] | — | 1 | — |
| n_67e4312b57cd | [107.6073744, -6.9201040] | Jalan Belakang Factory | 3 | — |
| n_4b41f3bdba9c | [107.6073939, -6.9155020] | Jalan Perintis Kemerdekaan, Jalan Suniaraja | 3 | — |
| n_41eaad2c41db | [107.6074080, -6.9150826] | Jalan Perintis Kemerdekaan, Jalan Viaduct | 3 | — |
| n_65aa7a94cf1e | [107.6074143, -6.9150198] | Jalan Perintis Kemerdekaan | 2 | — |
| n_cee622607e7e | [107.6074145, -6.9201083] | Jalan Belakang Factory | 3 | — |
| n_7991aae98699 | [107.6074316, -6.9225178] | Jalan Dalem Kaum | 3 | — |
| n_6760b8e55b4e | [107.6074601, -6.9195439] | — | 3 | — |
| n_bfd9b94479a8 | [107.6074764, -6.9222012] | — | 2 | — |
| n_4c7cf1b41b86 | [107.6075109, -6.9155083] | Jalan Perintis Kemerdekaan | 3 | — |
| n_4ccdc7776800 | [107.6075166, -6.9225267] | Jalan Alun-alun Timur, Jalan Dalem Kaum | 3 | — |
| n_10dd6cb973eb | [107.6075183, -6.9209033] | — | 2 | — |
| n_1c7aaed04647 | [107.6075260, -6.9212730] | Jalan Alun-alun Timur, Jalan Asia Afrika | 3 | — |
| n_c3ac3a32c87b | [107.6075394, -6.9216221] | — | 2 | — |
| n_39b267afc56c | [107.6075582, -6.9274413] | Gang Yuda | 1 | — |
| n_5bcdcc107ab2 | [107.6075641, -6.9142136] | Jalan Perintis Kemerdekaan | 1 | — |
| n_cee3fa49e05b | [107.6075753, -6.9211930] | Jalan Asia Afrika | 3 | — |
| n_c76898d4c3fd | [107.6075851, -6.9210857] | — | 2 | — |
| n_c9620fefb012 | [107.6075873, -6.9210530] | — | 3 | — |
| n_1bb55efe20bf | [107.6075959, -6.9156165] | Jalan Perintis Kemerdekaan, Jalan Suniaraja | 3 | — |
| n_2fa84b1985a5 | [107.6076345, -6.9202724] | — | 3 | — |
| n_5794a4d9a5de | [107.6076628, -6.9265936] | Gang Yuda | 3 | — |
| n_2bbd52339fef | [107.6076689, -6.9204319] | — | 1 | — |
| n_4300eacd830e | [107.6076762, -6.9212089] | Jalan Asia Afrika | 3 | — |
| n_0c66ba30cc87 | [107.6076772, -6.9225455] | Jalan Alun-alun Timur, Jalan Balonggede, Jalan Dalem Kaum | 4 | — |
| n_5d18c032cf55 | [107.6076927, -6.9210187] | — | 1 | — |
| n_1234ed64058d | [107.6077091, -6.9202802] | — | 1 | — |
| n_c8bbdb848f1b | [107.6077131, -6.9157650] | Jalan Suniaraja | 2 | — |
| n_490bc919b4a5 | [107.6077150, -6.9155223] | — | 3 | — |
| n_c585768ff077 | [107.6077955, -6.9259117] | Gang Yuda | 2 | — |
| n_be8a0ae2b555 | [107.6077961, -6.9212245] | Jalan Alun-alun Timur, Jalan Asia Afrika | 3 | — |
| n_d770e5332aaf | [107.6078076, -6.9258549] | Gang Yuda, Jalan Sasak Gantung | 4 | — |
| n_63ac8f54e0d7 | [107.6078197, -6.9173818] | Gang Cikapundung | 1 | — |
| n_19c57f70bd15 | [107.6078930, -6.9165986] | — | 1 | — |
| n_c07f9654254f | [107.6079058, -6.9250278] | Gang Disan | 3 | — |
| n_81dc7f7b5069 | [107.6079775, -6.9160775] | Jalan Suniaraja | 3 | — |
| n_f9895e229e73 | [107.6079833, -6.9238598] | Jalan Balonggede | 3 | — |
| n_79ae8269af94 | [107.6080497, -6.9212529] | Jalan Asia Afrika, Jalan Majapahit | 3 | — |
| n_60d6bbe4049d | [107.6080538, -6.9266758] | — | 1 | — |
| n_8ec5484f14fe | [107.6081550, -6.9185321] | — | 1 | — |
| n_433d7265c972 | [107.6081581, -6.9250894] | Gang Disan, Gang Haji Muhammad | 3 | — |
| n_a81af2b33e85 | [107.6081622, -6.9204684] | Jalan Majapahit | 3 | — |
| n_b6bd478815d8 | [107.6081856, -6.9183942] | Gang Cikapundung | 3 | — |
| n_190348ac42dd | [107.6081943, -6.9202004] | Jalan Belakang Factory, Jalan Majapahit | 3 | — |
| n_f8f829a0de5b | [107.6081976, -6.9262711] | — | 1 | — |
| n_98e22af2e322 | [107.6082439, -6.9259119] | Jalan Sasak Gantung | 3 | — |
| n_57d6f464357f | [107.6082697, -6.9204857] | — | 2 | — |
| n_33d3c347421f | [107.6082723, -6.9212776] | Jalan Asia Afrika | 3 | — |
| n_9c9e2e5171cb | [107.6082856, -6.9214105] | — | 2 | — |
| n_4df2bf23ff55 | [107.6083271, -6.9244055] | Gang Haji Muhammad, Jalan Pasundan | 3 | — |
| n_1b17ed6c40e4 | [107.6083333, -6.9217286] | — | 1 | — |
| n_cffe56796f65 | [107.6083519, -6.9240424] | Gang Wakaf, Jalan Pasundan | 3 | — |
| n_434680246852 | [107.6083630, -6.9238796] | Jalan Pasundan | 3 | — |
| n_0f36a3c10ef9 | [107.6083693, -6.9195612] | Jalan ABC, Jalan Majapahit | 3 | — |
| n_4890641db143 | [107.6083728, -6.9204993] | — | 2 | — |
| n_582733a0d230 | [107.6083738, -6.9236863] | Gang Bapak Uhon, Jalan Pasundan | 3 | — |
| n_6990fd7cf8ef | [107.6083953, -6.9233509] | Jalan Pasundan | 3 | — |
| n_faa7de0a4d5c | [107.6084385, -6.9196004] | Jalan ABC | 3 | — |
| n_63a154d328be | [107.6084422, -6.9226352] | Jalan Dalem Kaum, Jalan Pasundan | 3 | — |
| n_66d2f66274b1 | [107.6084574, -6.9162802] | Gang Apandi Dalam, Jalan Suniaraja | 3 | — |
| n_d378761d5516 | [107.6084580, -6.9162982] | Gang Apandi Dalam | 2 | — |
| n_19d16739e564 | [107.6084715, -6.9168173] | Gang Apandi Dalam | 1 | — |
| n_f64a33040dc0 | [107.6084759, -6.9184742] | Gang Cikapundung | 2 | — |
| n_ce58125dadbf | [107.6084957, -6.9208925] | — | 1 | — |
| n_547b18259cab | [107.6085038, -6.9226424] | Jalan Dalem Kaum | 2 | — |
| n_5c487f6b151a | [107.6085292, -6.9240504] | Gang Wakaf | 1 | — |
| n_3e56482150af | [107.6085661, -6.9196522] | Jalan ABC | 2 | — |
| n_43a0e4fde24d | [107.6085834, -6.9236950] | Gang Bapak Uhon | 1 | — |
| n_e33bfdc884d1 | [107.6085879, -6.9233660] | — | 1 | — |
| n_66dbda1a7f10 | [107.6087019, -6.9276940] | Jalan Pasundan | 1 | — |
| n_84377f6d6d9f | [107.6087199, -6.9226665] | Jalan Dalem Kaum | 2 | — |
| n_11ed0ec75917 | [107.6087425, -6.9271730] | Gang Haji Rais, Jalan Pasundan | 3 | — |
| n_71b7f0c6de36 | [107.6087809, -6.9259738] | Jalan Pasundan, Jalan Sasak Gantung | 4 | — |
| n_349fc1a95034 | [107.6087921, -6.9213346] | Jalan Asia Afrika, Jalan Dr. Ir. Sukarno | 3 | — |
| n_11bb6edf7447 | [107.6088022, -6.9196932] | Jalan ABC | 2 | — |
| n_ea365fcaed26 | [107.6088132, -6.9252203] | Gang Disan, Jalan Cakradireja, Jalan Pasundan | 4 | — |
| n_8d18d36a2b1d | [107.6088349, -6.9245314] | Jalan Pasundan | 3 | — |
| n_a600a31bc496 | [107.6088792, -6.9162786] | Jalan Braga, Jalan Suniaraja | 3 | — |
| n_ef7fb74a817d | [107.6089088, -6.9203619] | Jalan Dr. Ir. Sukarno | 3 | — |
| n_362606a856ed | [107.6089268, -6.9170569] | — | 1 | — |
| n_d7929baae1e7 | [107.6089555, -6.9199736] | Jalan Dr. Ir. Sukarno | 3 | — |
| n_57e476f9bafe | [107.6089865, -6.9159412] | Jalan Braga, Jalan Lembong | 3 | — |
| n_fa018b3af72f | [107.6089914, -6.9197261] | Jalan ABC, Jalan Dr. Ir. Sukarno | 3 | — |
| n_59d3dfb15f7f | [107.6089988, -6.9152244] | Jalan Braga, Jalan Viaduct | 3 | — |
| n_a02700074724 | [107.6090008, -6.9170424] | — | 2 | — |
| n_9bb032bfd97a | [107.6090248, -6.9163578] | Jalan Braga, Jalan Lembong | 3 | — |
| n_237a1f762c67 | [107.6090254, -6.9139243] | Jalan Braga | 1 | — |
| n_c28272b710a7 | [107.6091260, -6.9271870] | Gang Haji Rais | 3 | — |
| n_4ce1014881d1 | [107.6091414, -6.9269913] | — | 1 | — |
| n_469d35ba4a71 | [107.6091615, -6.9268376] | — | 1 | — |
| n_0cc4684e28cc | [107.6091796, -6.9260052] | Jalan Sasak Gantung | 4 | — |
| n_52c38fd85576 | [107.6091850, -6.9213810] | Jalan Asia Afrika | 2 | Gedung Merdeka |
| n_b584ed661b6f | [107.6091890, -6.9179685] | Gang Cikapundung | 2 | — |
| n_2e06dd84a83a | [107.6092005, -6.9169948] | Jalan Braga | 3 | — |
| n_46569bc2405c | [107.6092086, -6.9161842] | Jalan Lembong | 3 | — |
| n_aa15a44f84c7 | [107.6092155, -6.9265963] | — | 2 | — |
| n_aac05ee4abae | [107.6092188, -6.9266322] | — | 3 | — |
| n_c285d5887582 | [107.6092290, -6.9263555] | — | 3 | — |
| n_d739e7d5a04a | [107.6092359, -6.9177945] | — | 1 | — |
| n_5e2d4abc1c3d | [107.6092453, -6.9216780] | — | 3 | — |
| n_f15418fca279 | [107.6092801, -6.9213920] | Jalan Asia Afrika | 3 | — |
| n_c9dba40ecbc6 | [107.6093197, -6.9174272] | Jalan Braga | 2 | — |
| n_48b4194a2985 | [107.6093432, -6.9221140] | — | 3 | — |
| n_ea1ab0588a4f | [107.6093834, -6.9245563] | — | 1 | — |
| n_9c27fc530e00 | [107.6093979, -6.9179175] | Gang Cikapundung | 2 | — |
| n_05f368ba9e32 | [107.6094071, -6.9177472] | Jalan Braga | 3 | — |
| n_7b342a76379e | [107.6094184, -6.9255112] | Jalan Cakradireja | 3 | — |
| n_49231f48d6d3 | [107.6094210, -6.9217086] | — | 3 | — |
| n_2a0d2cbdd6da | [107.6094405, -6.9218038] | — | 3 | — |
| n_76ef5f003645 | [107.6094500, -6.9179040] | Gang Cikapundung, Jalan Braga | 3 | — |
| n_29031b6984d5 | [107.6094526, -6.9162909] | Jalan Lembong | 3 | — |
| n_91e06185ef7d | [107.6094599, -6.9222038] | — | 3 | — |
| n_d47198ffcebc | [107.6094601, -6.9214117] | Jalan Asia Afrika | 3 | — |
| n_c26e4ac0e2ca | [107.6094854, -6.9202708] | — | 1 | — |
| n_0cfd65379dfa | [107.6094895, -6.9161829] | — | 2 | — |
| n_a8d9d0fda45b | [107.6094962, -6.9266587] | Gang Haji Rais | 3 | — |
| n_2de895a04e89 | [107.6095077, -6.9181188] | Jalan Braga | 3 | — |
| n_d3808438c63a | [107.6095356, -6.9218215] | — | 3 | — |
| n_d0f5e23c881c | [107.6095401, -6.9245600] | — | 1 | — |
| n_4d4b640bf85c | [107.6095558, -6.9233229] | Jalan Pangarang Bawah I | 1 | — |
| n_ce52cc20b1af | [107.6095618, -6.9269940] | Gang Haji Rais | 3 | — |
| n_f8a34e6ae3ac | [107.6095644, -6.9181030] | — | 2 | — |
| n_ce1889b8d2dc | [107.6096217, -6.9222300] | — | 3 | — |
| n_17a1911d5ca8 | [107.6096319, -6.9185764] | Jalan Braga, Jalan Kejaksaan | 3 | — |
| n_fc115b7def5d | [107.6096966, -6.9218498] | — | 3 | — |
| n_407c298d44d3 | [107.6097121, -6.9164037] | Jalan Lembong | 3 | — |
| n_06850bd867fb | [107.6097252, -6.9163104] | — | 2 | — |
| n_1e603cc0d72c | [107.6097336, -6.9266743] | — | 3 | — |
| n_eaef5b627d23 | [107.6097504, -6.9161634] | — | 3 | — |
| n_90d6ac1f1e63 | [107.6097544, -6.9232938] | Jalan Pangarang Bawah I | 1 | — |
| n_86933aaa14bd | [107.6098116, -6.9180340] | — | 1 | — |
| n_ba39394ba6e0 | [107.6098141, -6.9227936] | Jalan Dalem Kaum, Jalan Homan, Jalan Pangarang | 4 | — |
| n_106f4d0d4e17 | [107.6098267, -6.9214610] | Jalan Asia Afrika, Jalan Braga | 3 | Simpang Braga |
| n_9f91503d139e | [107.6098430, -6.9260601] | Jalan Cakradireja, Jalan Sasak Gantung | 3 | — |
| n_543256e11623 | [107.6098577, -6.9239526] | Jalan Pangarang Bawah IV | 1 | — |
| n_11af747aa437 | [107.6098787, -6.9266859] | — | 1 | — |
| n_6718537b3d60 | [107.6098885, -6.9263931] | — | 1 | — |
| n_19b40e4ae2dd | [107.6099129, -6.9209043] | Jalan Braga | 3 | — |
| n_e48d875a83a1 | [107.6099184, -6.9235332] | Jalan Pangarang, Jalan Pangarang Dalam II | 3 | — |
| n_ab462457b55c | [107.6099483, -6.9206209] | Jalan Braga | 3 | — |
| n_a4059c41c616 | [107.6099601, -6.9202908] | Jalan Braga | 3 | — |
| n_a0e5df86bd25 | [107.6099747, -6.9197157] | Jalan ABC, Jalan Braga, Jalan Naripan | 4 | — |
| n_fe7ac346b985 | [107.6099829, -6.9214819] | Jalan Asia Afrika, Jalan Homan | 3 | — |
| n_bfa36b526e10 | [107.6099839, -6.9173425] | — | 1 | — |
| n_e895724799dc | [107.6100460, -6.9161649] | — | 2 | — |
| n_aee0e38f99b1 | [107.6100720, -6.9165602] | Jalan Lembong, Jalan Merdeka | 3 | — |
| n_39ec1ea940c6 | [107.6101178, -6.9163100] | Jalan Merdeka | 3 | — |
| n_2958285b88f0 | [107.6101211, -6.9267836] | Gang Sasak Gantung VII | 1 | — |
| n_155a09f94f49 | [107.6101251, -6.9185292] | Jalan Kejaksaan, Jalan Morce | 3 | — |
| n_ed6c94059a0b | [107.6101313, -6.9165901] | Jalan Lembong, Jalan Morce | 3 | — |
| n_7956f8655af1 | [107.6101321, -6.9161683] | Jalan Merdeka | 3 | — |
| n_5c9f54bc74cb | [107.6101348, -6.9240507] | Jalan Pangarang, Jalan Pangarang Bawah IV | 3 | — |
| n_bd9622bb9ed5 | [107.6101372, -6.9215762] | — | 2 | — |
| n_78856132fcda | [107.6101463, -6.9215025] | Jalan Asia Afrika | 3 | — |
| n_5edc1fcaff7e | [107.6101500, -6.9197383] | Jalan Naripan | 2 | — |
| n_8a1c6a32603c | [107.6101600, -6.9175349] | Jalan Morce | 3 | — |
| n_513081b8730e | [107.6101859, -6.9260796] | Jalan Sasak Gantung | 2 | — |
| n_2e6a62408c73 | [107.6101877, -6.9155247] | Jalan Merdeka | 3 | — |
| n_93f2e547444d | [107.6101984, -6.9153866] | Jalan Merdeka, Jalan Tera | 3 | — |
| n_6f597d0e9559 | [107.6101992, -6.9235233] | Jalan Pangarang Dalam II | 3 | — |
| n_5889b0397a34 | [107.6102016, -6.9163092] | — | 3 | — |
| n_846263860fcf | [107.6102060, -6.9152470] | Jalan Merdeka | 2 | — |
| n_72b28a17b364 | [107.6102120, -6.9215095] | Jalan Asia Afrika | 3 | — |
| n_ca5c4be816b9 | [107.6102500, -6.9159284] | — | 3 | — |
| n_eba752846d28 | [107.6102555, -6.9242459] | Jalan Pangarang, Jalan Pangarang Dalam I | 3 | — |
| n_c55274907434 | [107.6102674, -6.9146071] | Jalan Merdeka | 1 | — |
| n_4057807057f5 | [107.6102890, -6.9272958] | Gang Sasak Gantung IV | 1 | — |
| n_bfd8a6e108a0 | [107.6103196, -6.9246136] | — | 2 | — |
| n_2a87fc9cb9ce | [107.6103222, -6.9201164] | — | 1 | — |
| n_c3d7c3c376e5 | [107.6103561, -6.9154062] | Jalan Tera | 3 | — |
| n_bef8f6191d5e | [107.6103732, -6.9260808] | Jalan Sasak Gantung | 2 | — |
| n_404667876830 | [107.6103819, -6.9228595] | Jalan Dalem Kaum | 3 | — |
| n_3efff409961a | [107.6103846, -6.9227970] | — | 2 | — |
| n_3f62dcaa4941 | [107.6103866, -6.9150932] | — | 1 | — |
| n_072179048194 | [107.6103938, -6.9232308] | — | 3 | — |
| n_8ee6e1bf5b94 | [107.6104027, -6.9224635] | — | 1 | — |
| n_d917294357f3 | [107.6104092, -6.9246203] | Jalan Pangarang | 4 | — |
| n_23b288f2ec0c | [107.6104242, -6.9213865] | — | 3 | — |
| n_ba941315e691 | [107.6104259, -6.9215335] | Jalan Asia Afrika | 3 | — |
| n_7b0d2d836be0 | [107.6104299, -6.9260813] | Gang Sasak Gantung VII, Jalan Sasak Gantung | 3 | — |
| n_60121a1d0ae9 | [107.6104448, -6.9145057] | — | 1 | — |
| n_355265788591 | [107.6104483, -6.9211868] | — | 1 | — |
| n_6e8c2ec8d015 | [107.6104570, -6.9228683] | Jalan Dalem Kaum | 3 | — |
| n_b5a911ac4b46 | [107.6105193, -6.9260793] | Gang Sasak Gantung VI, Jalan Pangarang, Jalan Sasak Gantung | 4 | — |
| n_cf669bba7ac7 | [107.6105348, -6.9184863] | Jalan Kejaksaan | 3 | — |
| n_4ee63e087a89 | [107.6105891, -6.9260802] | Jalan Sasak Gantung | 3 | — |
| n_c71a8de46295 | [107.6105935, -6.9260045] | — | 2 | — |
| n_eba4595603ec | [107.6106113, -6.9168303] | Jalan Lembong | 3 | — |
| n_19bcbfd6abef | [107.6106149, -6.9232516] | — | 1 | — |
| n_f7badb763a53 | [107.6106230, -6.9216314] | — | 2 | — |
| n_e14f3272a905 | [107.6106248, -6.9241914] | Jalan Pangarang Dalam I | 3 | — |
| n_2d4a9609e291 | [107.6106307, -6.9215569] | Jalan Asia Afrika | 3 | — |
| n_638353d00246 | [107.6106401, -6.9199307] | — | 1 | — |
| n_e7448b64f435 | [107.6106525, -6.9272140] | Gang Sasak Gantung IV, Gang Sasak Gantung V | 3 | — |
| n_bdbb93f5186a | [107.6106660, -6.9167088] | — | 3 | — |
| n_c05670496767 | [107.6106731, -6.9268491] | Gang Sasak Gantung V, Gang Sasak Gantung VI | 3 | — |
| n_b9abf943ddde | [107.6106921, -6.9235753] | Jalan Pangarang Dalam II | 3 | — |
| n_5a3aa1980ee0 | [107.6107335, -6.9229004] | Jalan Dalem Kaum | 3 | — |
| n_43407725f974 | [107.6107568, -6.9211934] | — | 1 | — |
| n_d8659808cdc0 | [107.6108127, -6.9260972] | Gang Sasak Gantung V, Jalan Sasak Gantung | 3 | — |
| n_d98432651fa2 | [107.6108198, -6.9167427] | — | 1 | — |
| n_a771eaa81b66 | [107.6108249, -6.9169420] | Jalan Lembong | 3 | — |
| n_63d4530e4368 | [107.6108346, -6.9216660] | — | 2 | — |
| n_4de1bc72b70c | [107.6108437, -6.9215848] | Jalan Asia Afrika | 4 | — |
| n_fe9e01cded63 | [107.6108543, -6.9214969] | — | 2 | — |
| n_2d1db28baa12 | [107.6108598, -6.9199759] | — | 3 | — |
| n_dc7b1b67de70 | [107.6108628, -6.9199428] | — | 2 | — |
| n_2257937bc727 | [107.6108640, -6.9168559] | — | 2 | — |
| n_c1a8a90afcda | [107.6108667, -6.9213944] | — | 3 | — |
| n_4d3485b93b4e | [107.6108687, -6.9184205] | Jalan Kejaksaan, Jalan Telepon | 3 | — |
| n_46c565c62384 | [107.6108712, -6.9198660] | Jalan Naripan | 4 | — |
| n_e9b076b6e9a2 | [107.6109030, -6.9167881] | — | 3 | — |
| n_4636d9ded32a | [107.6109267, -6.9199897] | — | 3 | — |
| n_b4a06f7e2e75 | [107.6109278, -6.9169939] | Jalan Lembong, Jalan Telepon | 3 | — |
| n_1c4a5fc7cb7f | [107.6109304, -6.9199676] | — | 2 | — |
| n_683f0670c7d4 | [107.6109436, -6.9198797] | Jalan Naripan | 3 | — |
| n_047bdb0d5190 | [107.6109700, -6.9194321] | — | 1 | — |
| n_aa2870cc1b92 | [107.6110137, -6.9189717] | — | 1 | — |
| n_05956ee3f6dc | [107.6110255, -6.9198944] | Jalan Naripan | 4 | — |
| n_332ccc4bc7b6 | [107.6110345, -6.9242039] | Jalan Pangarang Dalam I | 2 | — |
| n_472378187dd4 | [107.6110424, -6.9246864] | Jalan Pangarang Dalam I | 3 | — |
| n_6fa1c862e311 | [107.6110652, -6.9203137] | — | 2 | — |
| n_fcf9fa2321e1 | [107.6110866, -6.9155951] | — | 2 | — |
| n_baaebeceea03 | [107.6110927, -6.9261185] | Gang Sasak Gantung IV, Jalan Sasak Gantung | 3 | — |
| n_c4d8477d801b | [107.6110954, -6.9154878] | Jalan Tera | 3 | — |
| n_27059c92f4bf | [107.6111028, -6.9180461] | — | 1 | — |
| n_6614aed69fba | [107.6111238, -6.9160224] | — | 3 | — |
| n_714ef81e1070 | [107.6111420, -6.9271258] | — | 1 | — |
| n_5df9e76ce4e6 | [107.6111530, -6.9199210] | Jalan Naripan | 3 | — |
| n_32220d0f4373 | [107.6111600, -6.9154999] | Jalan Tera | 3 | — |
| n_eb8377ba2c19 | [107.6111752, -6.9174284] | — | 3 | — |
| n_257ad3ce20b7 | [107.6112181, -6.9236717] | — | 1 | — |
| n_c547a23eee9f | [107.6112374, -6.9216318] | Jalan Asia Afrika | 3 | — |
| n_77e69b681346 | [107.6112500, -6.9215415] | — | 2 | — |
| n_70e14e08e343 | [107.6112533, -6.9201284] | — | 1 | — |
| n_ac133cccbef2 | [107.6112623, -6.9214437] | — | 3 | — |
| n_faaaf131caa3 | [107.6112676, -6.9199410] | Jalan Markoni, Jalan Naripan | 3 | — |
| n_767d18affd14 | [107.6112771, -6.9172713] | — | 2 | — |
| n_eec8bcb2e8bd | [107.6112865, -6.9212600] | — | 1 | — |
| n_f4299f2c6584 | [107.6113378, -6.9172020] | Jalan Lembong | 4 | — |
| n_4677ac462707 | [107.6113765, -6.9229750] | Jalan Dalem Kaum | 3 | — |
| n_c7d293ac6340 | [107.6113864, -6.9228822] | — | 2 | — |
| n_709a875abcb4 | [107.6113898, -6.9221267] | — | 1 | — |
| n_64a2da5f903a | [107.6114018, -6.9171062] | — | 2 | — |
| n_34c59b1e171a | [107.6114085, -6.9218484] | — | 3 | — |
| n_aa8a71e65354 | [107.6114208, -6.9189158] | Jalan Markoni | 3 | — |
| n_def2bfc9db9f | [107.6114214, -6.9216524] | Jalan Asia Afrika | 3 | — |
| n_45cc96547103 | [107.6114284, -6.9170674] | — | 3 | — |
| n_2374e54da87b | [107.6114287, -6.9215697] | — | 2 | — |
| n_31fb17cd9374 | [107.6114434, -6.9200618] | — | 2 | — |
| n_30ff7b97e226 | [107.6114590, -6.9199751] | Jalan Naripan | 3 | — |
| n_f1a0751d0787 | [107.6114765, -6.9172727] | Jalan Lembong | 3 | — |
| n_e04840b1248c | [107.6114770, -6.9255415] | — | 1 | — |
| n_61df7d104c9e | [107.6114812, -6.9185116] | Jalan Kejaksaan, Jalan Markoni | 4 | — |
| n_d246d49533ab | [107.6114816, -6.9218566] | — | 3 | — |
| n_c7d250ac8a9d | [107.6114890, -6.9217685] | — | 2 | — |
| n_c5ca0cca978c | [107.6115001, -6.9216626] | Jalan Asia Afrika | 3 | — |
| n_424a2d5fafb9 | [107.6115077, -6.9155398] | Jalan Tera | 3 | — |
| n_d27fb1a7b025 | [107.6115386, -6.9175855] | — | 2 | — |
| n_41834b8d3a4c | [107.6115788, -6.9173248] | Jalan Lembong, Jalan Markoni | 3 | — |
| n_a0d5b65b9b49 | [107.6115796, -6.9175824] | Jalan Markoni | 3 | — |
| n_b9064bc64a0f | [107.6115873, -6.9268737] | Gang Sasak Gantung III | 3 | — |
| n_9d8b2e94ae9f | [107.6116436, -6.9261605] | Gang Sasak Gantung III, Jalan Sasak Gantung | 3 | — |
| n_b1fda318f799 | [107.6116472, -6.9204678] | — | 1 | — |
| n_b4413cb8a722 | [107.6117061, -6.9268511] | — | 3 | — |
| n_b845703898d7 | [107.6117075, -6.9155649] | Jalan Tera | 3 | — |
| n_9ffe2760d7ef | [107.6117081, -6.9247371] | Jalan Lengkong Besar | 3 | — |
| n_a1233182aa07 | [107.6117141, -6.9237262] | — | 2 | — |
| n_17375da8c8cb | [107.6117142, -6.9246889] | Jalan Lengkong Besar, Jalan Paledang | 3 | — |
| n_12b581ccd5c7 | [107.6117478, -6.9231758] | — | 1 | — |
| n_00ecdf5d6b70 | [107.6117626, -6.9234527] | — | 2 | — |
| n_35fbd8f1fd70 | [107.6117666, -6.9271517] | — | 1 | — |
| n_4227b4990df2 | [107.6117733, -6.9167336] | — | 3 | — |
| n_c20c801801cd | [107.6117867, -6.9162794] | — | 1 | — |
| n_128315dacd43 | [107.6117934, -6.9237378] | Jalan Lengkong Besar | 4 | — |
| n_0e32f8200fe5 | [107.6118099, -6.9174381] | Jalan Lembong | 3 | — |
| n_718d02e5f3c0 | [107.6118166, -6.9234656] | Jalan Lengkong Besar | 3 | — |
| n_e4b3026fe877 | [107.6118219, -6.9217006] | Jalan Asia Afrika | 3 | — |
| n_469603d604df | [107.6118256, -6.9171488] | — | 1 | — |
| n_e99fd56196ba | [107.6118279, -6.9216007] | — | 2 | — |
| n_c2fbfb84edab | [107.6118464, -6.9165171] | — | 1 | — |
| n_d7bc72a8583d | [107.6118582, -6.9200469] | Jalan Naripan | 3 | — |
| n_794ed9fc2ae8 | [107.6118585, -6.9230332] | Jalan Dalem Kaum, Jalan Lengkong Besar, Jalan Lengkong Kecil | 4 | — |
| n_857b42d8cfe7 | [107.6118652, -6.9173219] | — | 3 | — |
| n_dc226c2ca361 | [107.6118687, -6.9252698] | Jalan Kolektor, Jalan Lengkong Besar | 3 | — |
| n_a64d0362fde7 | [107.6118990, -6.9174826] | Jalan Lembong | 3 | — |
| n_cedf7ec55b6c | [107.6119134, -6.9225354] | Jalan Lengkong Besar | 3 | — |
| n_3873735aeabc | [107.6119254, -6.9211297] | — | 2 | — |
| n_300da12b5383 | [107.6119262, -6.9155925] | Jalan Tera | 3 | — |
| n_ac5ce3d2bd7d | [107.6119291, -6.9224047] | Jalan Lengkong Besar | 3 | — |
| n_11f474c4bd1f | [107.6119475, -6.9209064] | — | 2 | — |
| n_462d90d31b56 | [107.6119659, -6.9221020] | Jalan Lengkong Besar | 3 | — |
| n_0b24d9a94266 | [107.6119664, -6.9163806] | — | 1 | — |
| n_65097c430183 | [107.6119718, -6.9265240] | Gang Sasak Gantung II | 1 | — |
| n_6d7d2b554439 | [107.6119758, -6.9225454] | — | 2 | — |
| n_f0877701234f | [107.6119839, -6.9224129] | — | 2 | — |
| n_7a03f5f5f299 | [107.6119845, -6.9212971] | — | 2 | — |
| n_56d2c2d472d3 | [107.6120070, -6.9205074] | — | 3 | — |
| n_c9d95080ab79 | [107.6120109, -6.9262336] | Gang Sasak Gantung II | 2 | — |
| n_7c4d3b8dc864 | [107.6120154, -6.9217245] | Jalan Asia Afrika, Jalan Lengkong Besar, Jalan Tamblong | 4 | — |
| n_e42046934e62 | [107.6120161, -6.9262010] | Gang Sasak Gantung II, Jalan Sasak Gantung | 3 | — |
| n_37943582a5e2 | [107.6120282, -6.9254956] | Jalan Lengkong Besar | 3 | — |
| n_2e458dd5499d | [107.6120546, -6.9221099] | — | 2 | — |
| n_3fbacc92ba75 | [107.6120663, -6.9205138] | — | 2 | — |
| n_09bb2b1c63c7 | [107.6120718, -6.9213137] | Jalan Tamblong | 3 | — |
| n_39b472e07e2a | [107.6121079, -6.9175693] | Jalan Lembong | 3 | — |
| n_c6108c8cb768 | [107.6121159, -6.9221154] | — | 3 | — |
| n_0bbb13aadc97 | [107.6121207, -6.9208351] | Jalan Tamblong | 3 | — |
| n_554432a66c6d | [107.6121512, -6.9174816] | — | 3 | — |
| n_97d5f70e4578 | [107.6121550, -6.9205282] | Jalan Tamblong | 3 | — |
| n_cbf5e22af015 | [107.6121712, -6.9208337] | — | 2 | — |
| n_680a74e217cf | [107.6122092, -6.9201091] | Jalan Naripan, Jalan Tamblong | 4 | — |
| n_704500ff53a9 | [107.6122323, -6.9165239] | — | 3 | — |
| n_6c28e9c0d982 | [107.6122402, -6.9198677] | Jalan Tamblong | 3 | — |
| n_2a9434077e1e | [107.6122484, -6.9176470] | Jalan Lembong | 3 | — |
| n_6a8bb3314b08 | [107.6122601, -6.9172513] | — | 1 | — |
| n_9be0f27710e2 | [107.6122710, -6.9262338] | Gang Sasak Gantung I, Jalan Sasak Gantung | 3 | — |
| n_ef08b38968d6 | [107.6122744, -6.9262643] | Gang Sasak Gantung I | 2 | — |
| n_9121740f37e8 | [107.6122952, -6.9194549] | Jalan Tamblong, Jalan Tamblong Dalam | 3 | — |
| n_70147c73f495 | [107.6122972, -6.9238105] | — | 3 | — |
| n_f427da47ad58 | [107.6123223, -6.9161293] | — | 3 | — |
| n_2b3f1e051c90 | [107.6123406, -6.9223504] | — | 1 | — |
| n_d3da89f176c0 | [107.6123449, -6.9186433] | Jalan Kejaksaan, Jalan Tamblong | 3 | — |
| n_bdacf75cdc83 | [107.6123500, -6.9187930] | Jalan Tamblong | 3 | — |
| n_add52d27f796 | [107.6123629, -6.9177100] | Jalan Lembong | 3 | — |
| n_e55ee68fd14b | [107.6123696, -6.9156548] | Jalan Tera | 3 | — |
| n_4b580076ac4c | [107.6123840, -6.9238230] | Gang Durahman | 3 | — |
| n_869bf76b0990 | [107.6123918, -6.9182691] | Jalan Tamblong | 2 | — |
| n_3b7c7f33c12f | [107.6123942, -6.9218830] | — | 2 | — |
| n_bc3e1ba44322 | [107.6123969, -6.9218624] | — | 2 | — |
| n_eb97d2f5c68f | [107.6124059, -6.9186557] | Jalan Kejaksaan, Jalan Tamblong | 3 | — |
| n_120f5df2fda3 | [107.6124061, -6.9217716] | Jalan Asia Afrika | 3 | — |
| n_81872983651f | [107.6124077, -6.9223530] | — | 1 | — |
| n_a7644d766f68 | [107.6124451, -6.9158070] | — | 2 | — |
| n_915793dc3211 | [107.6124564, -6.9156670] | Jalan Tera | 3 | — |
| n_87b0f238d5de | [107.6124572, -6.9182764] | Jalan Tamblong | 2 | — |
| n_f42cdcc0818e | [107.6124744, -6.9186738] | Jalan Kejaksaan | 2 | — |
| n_646986dc7977 | [107.6124794, -6.9219418] | — | 3 | — |
| n_1a7a956f51ea | [107.6124866, -6.9218741] | — | 2 | — |
| n_7fe3dae5918b | [107.6124983, -6.9217818] | Jalan Asia Afrika | 3 | — |
| n_0ba589536b90 | [107.6125008, -6.9247512] | Jalan Paledang | 3 | — |
| n_4c0a3eae2691 | [107.6125042, -6.9265334] | Gang Sasak Gantung I | 1 | — |
| n_74f2e666219e | [107.6125082, -6.9244030] | — | 1 | — |
| n_43cbba2d77d3 | [107.6125359, -6.9254704] | — | 2 | — |
| n_bfd30c29786d | [107.6125398, -6.9255348] | — | 2 | — |
| n_a2fd3cd87ac8 | [107.6126055, -6.9261738] | Jalan Jati, Jalan Lengkong Besar | 3 | — |
| n_020cb7586196 | [107.6126145, -6.9242767] | — | 2 | — |
| n_3bda517b927f | [107.6126470, -6.9262231] | Jalan Lengkong Besar, Jalan Sasak Gantung | 3 | — |
| n_7d416caae32d | [107.6126671, -6.9205105] | — | 1 | — |
| n_b0c7120746d0 | [107.6127048, -6.9218048] | Jalan Asia Afrika | 3 | — |
| n_1bcadfbc9217 | [107.6127174, -6.9218977] | — | 2 | — |
| n_5b609f67b1d1 | [107.6127241, -6.9202078] | Jalan Naripan | 3 | — |
| n_ae1908d37a80 | [107.6127275, -6.9218073] | Jalan Asia Afrika | 3 | — |
| n_d6556de204d1 | [107.6127442, -6.9157075] | Jalan Tera | 3 | — |
| n_9e68a83b8077 | [107.6127815, -6.9179662] | Jalan Lembong, Jalan Sumatra, Jalan Tamblong, Jalan Veteran | 4 | — |
| n_c624cc7fa7e8 | [107.6127832, -6.9219762] | — | 3 | — |
| n_9533af229941 | [107.6128100, -6.9212226] | — | 3 | — |
| n_6edc0fd96e4d | [107.6128227, -6.9219256] | — | 2 | — |
| n_103327d7d8c6 | [107.6128250, -6.9219091] | — | 2 | — |
| n_cb248f1a3daa | [107.6128352, -6.9218192] | Jalan Asia Afrika | 3 | — |
| n_62dccaa829e4 | [107.6128703, -6.9208678] | — | 2 | — |
| n_3358349e9411 | [107.6129374, -6.9177413] | — | 1 | — |
| n_27456302df50 | [107.6129850, -6.9220069] | — | 3 | — |
| n_557dd4ae276c | [107.6130293, -6.9219426] | — | 2 | — |
| n_8c154d532e01 | [107.6130366, -6.9171155] | — | 1 | — |
| n_187ba455f8c1 | [107.6130492, -6.9218436] | Jalan Asia Afrika | 3 | — |
| n_ee6593cb02df | [107.6130661, -6.9239479] | Gang Durahman | 2 | — |
| n_3d61618e2d36 | [107.6130714, -6.9267330] | Jalan Lengkong Besar | 4 | — |
| n_33514e2ff448 | [107.6130835, -6.9239509] | Gang Durahman | 3 | — |
| n_16cdc3fe85f2 | [107.6131156, -6.9218519] | Jalan Asia Afrika | 3 | — |
| n_43aabd4a031f | [107.6131346, -6.9217532] | — | 2 | — |
| n_65c32334448a | [107.6131370, -6.9274559] | Jalan Lengkong Besar | 1 | — |
| n_e7bb6294081a | [107.6131443, -6.9269688] | Jalan Cikawao, Jalan Lengkong Besar | 3 | — |
| n_63372fc3e2a8 | [107.6132405, -6.9213465] | — | 1 | — |
| n_918e5a81931c | [107.6132533, -6.9259135] | Jalan Jati, Jalan Nursijan | 3 | — |
| n_940fa24c6cfa | [107.6132556, -6.9256601] | Jalan Nursijan | 3 | — |
| n_de734cec8b6c | [107.6132646, -6.9267810] | — | 1 | — |
| n_f821471220cd | [107.6132723, -6.9254428] | Jalan Abdul Sukur, Jalan Nursijan | 3 | — |
| n_eb4aeed22907 | [107.6132743, -6.9251671] | Jalan Kolektor, Jalan Nursijan | 3 | — |
| n_e40fff08a4cc | [107.6132843, -6.9249085] | Jalan Nursijan | 2 | — |
| n_9ab533ab814d | [107.6132930, -6.9248183] | Jalan Nursijan, Jalan Paledang | 4 | — |
| n_48695ab9537c | [107.6133169, -6.9242742] | Gang Arnadi, Jalan Nursijan | 3 | — |
| n_f1be9e3fb112 | [107.6133211, -6.9244327] | Jalan Nursijan | 3 | — |
| n_adcc5dc4e14b | [107.6133250, -6.9264494] | Gang Cikawao Dalam | 1 | — |
| n_89d1ed96a45c | [107.6133517, -6.9240921] | Jalan Nursijan | 3 | — |
| n_d869bba985a1 | [107.6133665, -6.9174870] | — | 2 | — |
| n_3085009c709d | [107.6133749, -6.9171639] | — | 3 | — |
| n_f2946ea912c6 | [107.6133877, -6.9176597] | Jalan Sumatra | 3 | — |
| n_97f61b589d04 | [107.6134072, -6.9273393] | Jalan Cikawao | 1 | — |
| n_44c6aaaa1f88 | [107.6134481, -6.9171744] | — | 2 | — |
| n_d5aef92b8941 | [107.6134611, -6.9175513] | Jalan Sumatra | 3 | — |
| n_1c86b5639271 | [107.6135654, -6.9171914] | Jalan Sumatra | 3 | — |
| n_b5477e5b8e49 | [107.6136474, -6.9233492] | Jalan Nursijan | 2 | — |
| n_60fb224ba0ec | [107.6136482, -6.9232630] | Jalan Kasim, Jalan Lengkong Kecil, Jalan Nursijan | 4 | — |
| n_c68c71b66eb6 | [107.6137272, -6.9162973] | Jalan Natuna, Jalan Sumatra | 3 | — |
| n_649972434c0d | [107.6137712, -6.9219312] | Jalan Asia Afrika, Jalan Saad | 3 | — |
| n_1b7f40298cab | [107.6137927, -6.9209966] | Jalan Saad | 3 | — |
| n_0e4f2d6f474d | [107.6137957, -6.9158688] | Jalan Sumatra, Jalan Tera | 3 | — |
| n_6e1edb39e8b3 | [107.6138001, -6.9185374] | Jalan Van De Venter, Jalan Veteran | 3 | — |
| n_f212032e2d06 | [107.6138326, -6.9255176] | Jalan Abdul Sukur | 2 | — |
| n_fb1637824fb5 | [107.6138375, -6.9156373] | Jalan Rakata, Jalan Sumatra | 3 | — |
| n_09e5f7aca68f | [107.6138509, -6.9204361] | Jalan Naripan, Jalan Saad | 4 | — |
| n_64611e825f87 | [107.6139237, -6.9219510] | Jalan Asia Afrika, Jalan Kasim | 3 | — |
| n_4b005d8c1239 | [107.6139302, -6.9243023] | Gang Arnadi | 3 | — |
| n_2afcdaa79bac | [107.6139543, -6.9242251] | — | 2 | — |
| n_f7ed35303081 | [107.6139552, -6.9149332] | Jalan Jawa, Jalan Sumatra | 2 | — |
| n_dd3005ab5b4a | [107.6140404, -6.9240980] | — | 3 | — |
| n_c7ae29d7ed5d | [107.6140508, -6.9198069] | Jalan Saad, Jalan Tamblong Dalam | 3 | — |
| n_af7e01c43c3c | [107.6140705, -6.9197406] | Jalan Saad | 3 | — |
| n_f71883e30659 | [107.6141305, -6.9254678] | Jalan Abdul Sukur | 2 | — |
| n_00abb23e7793 | [107.6141328, -6.9233260] | Jalan Lengkong Kecil | 3 | — |
| n_5d0518d68dfb | [107.6141460, -6.9190977] | Jalan Kejaksaan | 2 | — |
| n_ce9333ea2895 | [107.6141465, -6.9194714] | Jalan Ramli, Jalan Saad | 3 | — |
| n_edc31b02e5e4 | [107.6141694, -6.9259738] | Jalan Jati | 3 | — |
| n_b404decc4346 | [107.6141712, -6.9259456] | Jalan Bapa Supi | 2 | — |
| n_5d4d2d10b3ff | [107.6141831, -6.9271078] | — | 1 | — |
| n_4cb31958daf4 | [107.6142036, -6.9254775] | Gang Marhayi, Jalan Abdul Sukur, Jalan Bapa Supi | 4 | — |
| n_f87fcb587383 | [107.6142166, -6.9182501] | Jalan Cibuntut Dalam, Jalan Van De Venter | 3 | — |
| n_c5a675efd860 | [107.6142242, -6.9249556] | Jalan Bapa Supi | 2 | — |
| n_d4dcd5a34d89 | [107.6142269, -6.9248951] | Jalan Bapa Supi, Jalan Paledang | 4 | — |
| n_17cf8f6aedd5 | [107.6142422, -6.9191268] | Jalan Kejaksaan, Jalan Saad | 3 | — |
| n_06467d4efe57 | [107.6142658, -6.9268722] | — | 3 | — |
| n_670e2a03ac80 | [107.6142990, -6.9181921] | Jalan Van De Venter | 3 | — |
| n_93f83946a293 | [107.6143218, -6.9244216] | Jalan Bapa Nalim, Jalan Bapa Supi | 3 | — |
| n_f55dcddc2539 | [107.6143274, -6.9220013] | Jalan Asia Afrika | 3 | — |
| n_757677879166 | [107.6143302, -6.9188120] | Jalan Saad, Jalan Veteran | 3 | — |
| n_b7215a095dc9 | [107.6143331, -6.9243746] | Jalan Bapa Supi | 3 | — |
| n_6e539edda9b4 | [107.6143381, -6.9266784] | Gang Cikawao Dalam | 3 | — |
| n_65e1ed25cb6b | [107.6143408, -6.9243406] | Jalan Ardisasmita, Jalan Bapa Supi | 3 | — |
| n_98d4d836d0cf | [107.6143755, -6.9241758] | Jalan Bapa Supi | 3 | — |
| n_ffe043200a0a | [107.6144303, -6.9239159] | Jalan Bapa Supi | 2 | — |
| n_1213fc4fcf32 | [107.6144455, -6.9218877] | — | 2 | — |
| n_85982270d1c9 | [107.6144857, -6.9220225] | Jalan Asia Afrika | 3 | — |
| n_3528f8b7b2ea | [107.6144864, -6.9219223] | — | 3 | — |
| n_ca8026d161cf | [107.6144924, -6.9278310] | Jalan Cikawao Dalam I | 1 | — |
| n_38abcfd28c4b | [107.6145208, -6.9233765] | Jalan Bapa Supi, Jalan Lengkong Kecil | 3 | — |
| n_8b305d758a02 | [107.6146487, -6.9213039] | — | 2 | — |
| n_e53fabf2357e | [107.6146641, -6.9179353] | Jalan Buton, Jalan Van De Venter | 3 | — |
| n_cfee106ed9cc | [107.6147532, -6.9164634] | Jalan Cibuntut, Jalan Natuna | 3 | — |
| n_90b783a3748e | [107.6147652, -6.9270854] | Jalan Cikawao Dalam I | 3 | — |
| n_2c8615b3c3b5 | [107.6147998, -6.9170088] | Jalan Cibuntut, Jalan Cibuntut Dalam | 3 | — |
| n_f1e26b3b0ac8 | [107.6148021, -6.9206115] | Jalan Naripan | 3 | — |
| n_a8b326cb2b91 | [107.6148391, -6.9268715] | Gang Cikawao Dalam, Jalan Cikawao Dalam I | 3 | — |
| n_e704fe432a6f | [107.6148866, -6.9177648] | Jalan Buton, Jalan Cibuntut, Jalan Van De Venter | 4 | — |
| n_b7ab342f598f | [107.6149029, -6.9180935] | Jalan Buton | 3 | — |
| n_9fe737bc0beb | [107.6149227, -6.9234287] | Jalan Lengkong Kecil | 3 | — |
| n_d0abb2f91108 | [107.6149247, -6.9220785] | Jalan Asia Afrika, Jalan Embong | 3 | — |
| n_8933d1e2e8cc | [107.6149410, -6.9233608] | — | 2 | — |
| n_cae9a6ba0396 | [107.6149692, -6.9231372] | — | 1 | — |
| n_3495d92d7276 | [107.6149871, -6.9239970] | Gang Ardisasmita | 1 | — |
| n_715062d61cb4 | [107.6151417, -6.9213816] | Jalan Embong | 3 | — |
| n_6ac2ad9092db | [107.6153363, -6.9207100] | Jalan Embong, Jalan Naripan | 2 | — |
| n_df27e04577b5 | [107.6153517, -6.9242897] | Gang Ardisasmita, Jalan Ardisasmita | 3 | — |
| n_10dc9c4425e8 | [107.6153633, -6.9266943] | Jalan Cikawao Dalam I | 1 | — |
| n_6f380da9d6e5 | [107.6153789, -6.9256354] | Gang Marhayi | 1 | — |
| n_faeaca3c522c | [107.6154105, -6.9262321] | Jalan Jati | 1 | — |
| n_70065566c7d1 | [107.6154923, -6.9235027] | Jalan Lengkong Kecil | 1 | — |
| n_215468d4264f | [107.6154989, -6.9189401] | — | 1 | — |
| n_cf0988b84790 | [107.6155378, -6.9247640] | Jalan Bapa Nalim | 1 | — |
| n_cf83cd1f2224 | [107.6155773, -6.9198571] | Jalan Ramli | 1 | — |
| n_ca3426e7a61d | [107.6155852, -6.9152856] | Jalan Jawa | 1 | — |
| n_6c4740f405ba | [107.6156437, -6.9244086] | Gang Ardisasmita | 1 | — |
| n_493432ce9082 | [107.6157093, -6.9194533] | Jalan Veteran | 1 | — |
| n_46ca21df7df6 | [107.6158185, -6.9182073] | Jalan Buton | 1 | — |
| n_f8883ce4f08c | [107.6158901, -6.9222052] | Jalan Asia Afrika | 1 | — |
| n_f1aad2866b66 | [107.6160707, -6.9169656] | Jalan Van De Venter | 1 | — |
| n_8366e2b0f5f6 | [107.6164245, -6.9251127] | Jalan Paledang | 1 | — |
| n_8533ab81cb1f | [107.6181287, -6.9173030] | Jalan Natuna | 1 | — |
| n_77aa838ee730 | [107.6182013, -6.9167005] | Jalan Rakata | 1 | — |

## Ruas berarah

| From | To | Nama jalan | Bearing (°) | Panjang (m) | Oneway |
|---|---|---|---:|---:|---|
| n_00abb23e7793 | n_38abcfd28c4b | Jalan Lengkong Kecil | 97.5 | 43.2 | tidak |
| n_00abb23e7793 | n_60fb224ba0ec | Jalan Lengkong Kecil | 277.5 | 54.0 | tidak |
| n_00abb23e7793 | n_dd3005ab5b4a | — | 186.8 | 86.7 | tidak |
| n_00ecdf5d6b70 | n_12b581ccd5c7 | — | 357.0 | 31.5 | tidak |
| n_00ecdf5d6b70 | n_718d02e5f3c0 | — | 103.5 | 6.1 | tidak |
| n_020cb7586196 | n_70147c73f495 | — | 326.0 | 82.0 | tidak |
| n_020cb7586196 | n_f1be9e3fb112 | — | 102.5 | 85.3 | tidak |
| n_028920be1699 | n_92db2d96772f | Jalan Otto Iskandardinata | 11.6 | 20.5 | tidak |
| n_028920be1699 | n_95d3834f6ab0 | Jalan Otto Iskandardinata | 355.6 | 22.0 | tidak |
| n_028920be1699 | n_f338d4b3aae1 | Jalan Otto Iskandardinata | 183.9 | 70.6 | tidak |
| n_0312ad6aa200 | n_7c33ae63b15c | Jalan Ciguriang | 185.1 | 14.6 | tidak |
| n_0312ad6aa200 | n_af2e9404baad | Jalan Ciguriang | 8.7 | 87.6 | tidak |
| n_0312ad6aa200 | n_ef7360d8bafe | — | 106.8 | 17.4 | tidak |
| n_035d3ca83fd6 | n_64938511c966 | — | 98.5 | 82.8 | tidak |
| n_047bdb0d5190 | n_05956ee3f6dc | — | 173.2 | 66.5 | tidak |
| n_0508362b3f70 | n_9dc743b1570c | Jalan Kebon Manggu | 9.0 | 34.1 | tidak |
| n_0508362b3f70 | n_bcdaf9538801 | Jalan Kebon Manggu | 181.1 | 84.1 | tidak |
| n_0508362b3f70 | n_c69ef7565490 | — | 271.3 | 39.2 | tidak |
| n_053c4d5e4699 | n_121447a672ae | — | 274.4 | 27.2 | tidak |
| n_053c4d5e4699 | n_43de68709046 | — | 104.0 | 89.8 | tidak |
| n_05956ee3f6dc | n_047bdb0d5190 | — | 353.2 | 66.5 | tidak |
| n_05956ee3f6dc | n_5df9e76ce4e6 | Jalan Naripan | 101.9 | 14.4 | tidak |
| n_05956ee3f6dc | n_683f0670c7d4 | Jalan Naripan | 280.2 | 9.2 | tidak |
| n_05956ee3f6dc | n_6fa1c862e311 | — | 174.6 | 63.3 | tidak |
| n_05cccd06b81a | n_9fa95a4b0ab4 | — | 300.3 | 64.3 | tidak |
| n_05f368ba9e32 | n_76ef5f003645 | Jalan Braga | 164.8 | 18.1 | tidak |
| n_05f368ba9e32 | n_c9dba40ecbc6 | Jalan Braga | 344.8 | 36.9 | tidak |
| n_05f368ba9e32 | n_d739e7d5a04a | — | 254.4 | 19.6 | tidak |
| n_05f551c0ab54 | n_4d8f018f8059 | Jalan Ciguriang | 184.9 | 22.4 | tidak |
| n_05f551c0ab54 | n_7c33ae63b15c | Jalan Ciguriang | 6.2 | 35.2 | tidak |
| n_06467d4efe57 | n_5d4d2d10b3ff | — | 199.2 | 27.7 | tidak |
| n_06467d4efe57 | n_6e539edda9b4 | — | 20.3 | 23.0 | tidak |
| n_06467d4efe57 | n_90b783a3748e | — | 113.3 | 60.1 | tidak |
| n_06850bd867fb | n_407c298d44d3 | — | 187.9 | 10.5 | tidak |
| n_06850bd867fb | n_eaef5b627d23 | — | 9.7 | 16.6 | tidak |
| n_072179048194 | n_19bcbfd6abef | — | 95.4 | 24.5 | tidak |
| n_072179048194 | n_6e8c2ec8d015 | — | 9.8 | 41.4 | tidak |
| n_072179048194 | n_6f597d0e9559 | — | 213.4 | 46.9 | tidak |
| n_0739e24ee5cd | n_2fd5a7f7315e | Jalan Banceuy | 5.6 | 12.9 | tidak |
| n_0739e24ee5cd | n_83f95e6ad7f2 | — | 270.7 | 25.5 | tidak |
| n_0739e24ee5cd | n_b1e764f551a9 | Jalan Banceuy | 187.2 | 25.7 | tidak |
| n_0836411d4b94 | n_53665d34c520 | Jalan Ciguriang | 185.8 | 2.6 | tidak |
| n_0836411d4b94 | n_b5379da7ce4d | Jalan Simpang | 96.4 | 14.9 | tidak |
| n_0836411d4b94 | n_b5ab1301ce89 | Jalan Simpang | 274.6 | 20.6 | tidak |
| n_08421afc3d8e | n_31aeae3927fe | — | 77.5 | 24.0 | tidak |
| n_08421afc3d8e | n_a7f90b99a80f | Gang Darmawinata | 185.4 | 86.8 | tidak |
| n_08421afc3d8e | n_af2e9404baad | — | 274.3 | 57.1 | tidak |
| n_09bb2b1c63c7 | n_0bbb13aadc97 | Jalan Tamblong | 5.8 | 53.5 | tidak |
| n_09bb2b1c63c7 | n_7a03f5f5f299 | — | 280.8 | 9.8 | tidak |
| n_09bb2b1c63c7 | n_7c4d3b8dc864 | Jalan Tamblong | 187.8 | 46.1 | tidak |
| n_09e5f7aca68f | n_1b7f40298cab | Jalan Saad | 185.9 | 62.8 | tidak |
| n_09e5f7aca68f | n_5b609f67b1d1 | Jalan Naripan | 281.5 | 127.0 | tidak |
| n_09e5f7aca68f | n_c7ae29d7ed5d | Jalan Saad | 17.5 | 73.4 | tidak |
| n_09e5f7aca68f | n_f1e26b3b0ac8 | Jalan Naripan | 100.5 | 106.8 | tidak |
| n_0b24d9a94266 | n_300da12b5383 | — | 357.1 | 89.0 | tidak |
| n_0ba589536b90 | n_17375da8c8cb | Jalan Paledang | 274.6 | 87.1 | tidak |
| n_0ba589536b90 | n_74f2e666219e | — | 1.2 | 38.8 | tidak |
| n_0ba589536b90 | n_9ab533ab814d | Jalan Paledang | 94.9 | 87.8 | tidak |
| n_0bbb13aadc97 | n_09bb2b1c63c7 | Jalan Tamblong | 185.8 | 53.5 | tidak |
| n_0bbb13aadc97 | n_97d5f70e4578 | Jalan Tamblong | 6.3 | 34.3 | tidak |
| n_0bbb13aadc97 | n_cbf5e22af015 | — | 88.4 | 5.6 | tidak |
| n_0c3874ae9765 | n_4c81165bc29a | — | 1.6 | 3.6 | tidak |
| n_0c3874ae9765 | n_637dd7315919 | Jalan Simpang | 95.2 | 53.8 | tidak |
| n_0c3874ae9765 | n_b5379da7ce4d | Jalan Simpang | 275.5 | 33.6 | tidak |
| n_0c66ba30cc87 | n_4ccdc7776800 | Jalan Dalem Kaum | 276.7 | 17.9 | tidak |
| n_0c66ba30cc87 | n_63a154d328be | Jalan Dalem Kaum | 96.7 | 85.0 | tidak |
| n_0c66ba30cc87 | n_be8a0ae2b555 | Jalan Alun-alun Timur | 5.1 | 147.5 | tidak |
| n_0c66ba30cc87 | n_f9895e229e73 | Jalan Balonggede | 167.0 | 178.5 | tidak |
| n_0c99efe1a9f9 | n_88a074fee2b0 | — | 38.1 | 23.9 | tidak |
| n_0c99efe1a9f9 | n_bb503122775e | — | 189.1 | 3.9 | tidak |
| n_0c99efe1a9f9 | n_c9620fefb012 | — | 97.7 | 36.9 | tidak |
| n_0cc4684e28cc | n_71b7f0c6de36 | Jalan Sasak Gantung | 274.5 | 44.1 | tidak |
| n_0cc4684e28cc | n_7b342a76379e | — | 25.6 | 74.2 | tidak |
| n_0cc4684e28cc | n_9f91503d139e | Jalan Sasak Gantung | 94.8 | 73.5 | tidak |
| n_0cc4684e28cc | n_c285d5887582 | — | 172.0 | 41.5 | tidak |
| n_0cfd65379dfa | n_29031b6984d5 | — | 198.7 | 12.7 | tidak |
| n_0cfd65379dfa | n_eaef5b627d23 | — | 85.7 | 29.6 | tidak |
| n_0e32f8200fe5 | n_41834b8d3a4c | Jalan Lembong | 296.3 | 28.4 | tidak |
| n_0e32f8200fe5 | n_857b42d8cfe7 | — | 25.3 | 14.3 | tidak |
| n_0e32f8200fe5 | n_a64d0362fde7 | Jalan Lembong | 116.7 | 11.0 | tidak |
| n_0e4f2d6f474d | n_c68c71b66eb6 | Jalan Sumatra | 189.0 | 48.2 | tidak |
| n_0e4f2d6f474d | n_d6556de204d1 | Jalan Tera | 278.8 | 117.6 | tidak |
| n_0e4f2d6f474d | n_fb1637824fb5 | Jalan Sumatra | 10.2 | 26.1 | tidak |
| n_0f36a3c10ef9 | n_190348ac42dd | Jalan Majapahit | 195.2 | 73.8 | tidak |
| n_0f36a3c10ef9 | n_47dc93cfd4eb | Jalan ABC | 295.8 | 154.9 | tidak |
| n_0f36a3c10ef9 | n_faa7de0a4d5c | Jalan ABC | 119.7 | 8.8 | tidak |
| n_0f69c7bea709 | n_f97bb8155303 | Jalan Jendral Sudirman | 96.8 | 422.4 | tidak |
| n_103327d7d8c6 | n_6edc0fd96e4d | — | 187.9 | 1.9 | tidak |
| n_103327d7d8c6 | n_cb248f1a3daa | — | 6.4 | 10.1 | tidak |
| n_106f4d0d4e17 | n_19b40e4ae2dd | Jalan Braga | 8.7 | 62.6 | tidak |
| n_106f4d0d4e17 | n_d47198ffcebc | Jalan Asia Afrika | 277.7 | 40.8 | tidak |
| n_106f4d0d4e17 | n_fe7ac346b985 | Jalan Asia Afrika | 97.7 | 17.4 | tidak |
| n_1091617dd72c | n_3bcac6976268 | Jalan Dulatip | 184.6 | 61.3 | tidak |
| n_1091617dd72c | n_4638e0f51487 | Jalan Dulatip | 0.1 | 89.1 | tidak |
| n_1091617dd72c | n_5101a027ec99 | Jalan Ence Azis | 277.9 | 450.6 | tidak |
| n_10dc9c4425e8 | n_a8b326cb2b91 | Jalan Cikawao Dalam I | 251.2 | 75.6 | tidak |
| n_10dd6cb973eb | n_88a074fee2b0 | — | 277.9 | 17.1 | tidak |
| n_10dd6cb973eb | n_c9620fefb012 | — | 155.4 | 23.8 | tidak |
| n_11af747aa437 | n_1e603cc0d72c | — | 274.6 | 16.1 | tidak |
| n_11bb6edf7447 | n_3e56482150af | Jalan ABC | 279.9 | 26.5 | tidak |
| n_11bb6edf7447 | n_fa018b3af72f | Jalan ABC | 99.9 | 21.2 | tidak |
| n_11ed0ec75917 | n_66dbda1a7f10 | Jalan Pasundan | 184.4 | 58.1 | tidak |
| n_11ed0ec75917 | n_71b7f0c6de36 | Jalan Pasundan | 1.8 | 133.4 | tidak |
| n_11ed0ec75917 | n_c28272b710a7 | Gang Haji Rais | 92.1 | 42.4 | tidak |
| n_11f474c4bd1f | n_3873735aeabc | — | 185.6 | 24.9 | tidak |
| n_11f474c4bd1f | n_56d2c2d472d3 | — | 8.4 | 44.9 | tidak |
| n_120f5df2fda3 | n_7c4d3b8dc864 | Jalan Asia Afrika | 276.9 | 43.5 | tidak |
| n_120f5df2fda3 | n_7fe3dae5918b | Jalan Asia Afrika | 96.4 | 10.2 | tidak |
| n_120f5df2fda3 | n_bc3e1ba44322 | — | 185.7 | 10.2 | tidak |
| n_1213fc4fcf32 | n_3528f8b7b2ea | — | 130.4 | 6.2 | tidak |
| n_1213fc4fcf32 | n_f55dcddc2539 | — | 225.9 | 22.2 | tidak |
| n_121447a672ae | n_053c4d5e4699 | — | 94.4 | 27.2 | tidak |
| n_121447a672ae | n_2f3cc07b03cc | Jalan Otto Iskandardinata | 4.1 | 22.8 | tidak |
| n_121447a672ae | n_726f4d5ccfb3 | Jalan Otto Iskandardinata | 183.7 | 18.2 | tidak |
| n_1234ed64058d | n_2fa84b1985a5 | — | 276.0 | 8.3 | tidak |
| n_126f3806e9bd | n_52796a8bf824 | Jalan Suniaraja | 259.5 | 80.9 | tidak |
| n_126f3806e9bd | n_5c334dd209cd | Gang Suniaraja | 171.3 | 148.9 | tidak |
| n_126f3806e9bd | n_8ede16d6dfb9 | Jalan Suniaraja | 78.6 | 40.0 | tidak |
| n_128315dacd43 | n_17375da8c8cb | Jalan Lengkong Besar | 184.7 | 106.1 | tidak |
| n_128315dacd43 | n_70147c73f495 | — | 98.3 | 56.2 | tidak |
| n_128315dacd43 | n_718d02e5f3c0 | Jalan Lengkong Besar | 4.8 | 30.4 | tidak |
| n_128315dacd43 | n_a1233182aa07 | — | 278.4 | 8.8 | tidak |
| n_12a4d32b822a | n_1962dc40f15b | Jalan Perintis Kemerdekaan | 189.0 | 69.9 | tidak |
| n_12b581ccd5c7 | n_00ecdf5d6b70 | — | 177.0 | 31.5 | tidak |
| n_155a09f94f49 | n_17a1911d5ca8 | Jalan Kejaksaan | 264.5 | 54.7 | tidak |
| n_155a09f94f49 | n_8a1c6a32603c | Jalan Morce | 2.0 | 111.0 | tidak |
| n_155a09f94f49 | n_cf669bba7ac7 | Jalan Kejaksaan | 84.0 | 45.5 | tidak |
| n_155a8bccde9e | n_24c5dc7f538a | — | 275.7 | 4.1 | tidak |
| n_155a8bccde9e | n_af88df2e287a | — | 29.6 | 63.7 | tidak |
| n_16cdc3fe85f2 | n_187ba455f8c1 | Jalan Asia Afrika | 277.2 | 7.4 | tidak |
| n_16cdc3fe85f2 | n_43aabd4a031f | — | 10.8 | 11.2 | tidak |
| n_16cdc3fe85f2 | n_649972434c0d | Jalan Asia Afrika | 96.9 | 72.9 | tidak |
| n_17375da8c8cb | n_0ba589536b90 | Jalan Paledang | 94.6 | 87.1 | tidak |
| n_17375da8c8cb | n_128315dacd43 | Jalan Lengkong Besar | 4.7 | 106.1 | tidak |
| n_17375da8c8cb | n_9ffe2760d7ef | Jalan Lengkong Besar | 187.2 | 5.4 | tidak |
| n_17a1911d5ca8 | n_155a09f94f49 | Jalan Kejaksaan | 84.5 | 54.7 | tidak |
| n_17a1911d5ca8 | n_2de895a04e89 | Jalan Braga | 344.9 | 52.7 | tidak |
| n_17a1911d5ca8 | n_a0e5df86bd25 | Jalan Braga | 163.4 | 132.2 | tidak |
| n_17c8def345b5 | n_4638e0f51487 | Jalan Haji Durasid | 273.6 | 125.1 | tidak |
| n_17c8def345b5 | n_95c4990939af | Jalan Tamim | 13.2 | 58.6 | tidak |
| n_17c8def345b5 | n_e8fc8c879a8b | Jalan Tamim | 188.8 | 56.9 | tidak |
| n_17cf8f6aedd5 | n_5d0518d68dfb | Jalan Kejaksaan | 286.9 | 11.1 | tidak |
| n_17cf8f6aedd5 | n_757677879166 | Jalan Saad | 15.5 | 36.3 | tidak |
| n_17cf8f6aedd5 | n_ce9333ea2895 | Jalan Saad | 195.4 | 39.8 | tidak |
| n_1846dc537c88 | n_6761e196cdad | Jalan Dalem Kaum | 101.5 | 21.8 | tidak |
| n_1846dc537c88 | n_bc84f7748b5c | Jalan Dalem Kaum | 278.0 | 165.2 | tidak |
| n_187ba455f8c1 | n_16cdc3fe85f2 | Jalan Asia Afrika | 97.2 | 7.4 | tidak |
| n_187ba455f8c1 | n_557dd4ae276c | — | 191.3 | 11.2 | tidak |
| n_187ba455f8c1 | n_cb248f1a3daa | Jalan Asia Afrika | 276.6 | 23.8 | tidak |
| n_190348ac42dd | n_0f36a3c10ef9 | Jalan Majapahit | 15.2 | 73.8 | tidak |
| n_190348ac42dd | n_a81af2b33e85 | Jalan Majapahit | 186.8 | 30.0 | tidak |
| n_190348ac42dd | n_cee622607e7e | Jalan Belakang Factory | 276.8 | 86.7 | tidak |
| n_1962dc40f15b | n_12a4d32b822a | Jalan Perintis Kemerdekaan | 9.0 | 69.9 | tidak |
| n_1962dc40f15b | n_9d0d681b7fee | Jalan Perintis Kemerdekaan | 172.1 | 19.9 | tidak |
| n_1962dc40f15b | n_f471caeade2f | Jalan Stasiun Timur | 228.3 | 29.3 | tidak |
| n_19b40e4ae2dd | n_106f4d0d4e17 | Jalan Braga | 188.7 | 62.6 | tidak |
| n_19b40e4ae2dd | n_ab462457b55c | Jalan Braga | 7.1 | 31.8 | tidak |
| n_19b40e4ae2dd | n_ab462457b55c | — | 7.1 | 58.0 | tidak |
| n_19bcbfd6abef | n_072179048194 | — | 275.4 | 24.5 | tidak |
| n_19c57f70bd15 | n_81dc7f7b5069 | — | 9.1 | 61.3 | tidak |
| n_19d16739e564 | n_d378761d5516 | Gang Apandi Dalam | 358.5 | 57.7 | tidak |
| n_1a54ee3a44cf | n_47b7ae99a522 | Jalan Otto Iskandardinata | 184.1 | 71.7 | tidak |
| n_1a54ee3a44cf | n_cf0684b10157 | Jalan Otto Iskandardinata | 5.2 | 8.0 | tidak |
| n_1a54ee3a44cf | n_dc8f09d777de | Jalan Kepatihan | 90.6 | 51.1 | tidak |
| n_1a7a956f51ea | n_646986dc7977 | — | 186.0 | 7.6 | tidak |
| n_1a7a956f51ea | n_7fe3dae5918b | — | 7.2 | 10.3 | tidak |
| n_1ad5a4b5a065 | n_a551d0e70edc | Jalan Otto Iskandardinata | 3.2 | 177.3 | tidak |
| n_1b17ed6c40e4 | n_9c9e2e5171cb | — | 351.5 | 38.3 | tidak |
| n_1b7f40298cab | n_09e5f7aca68f | Jalan Saad | 5.9 | 62.8 | tidak |
| n_1b7f40298cab | n_62dccaa829e4 | — | 278.0 | 103.4 | tidak |
| n_1b7f40298cab | n_649972434c0d | Jalan Saad | 181.3 | 104.0 | tidak |
| n_1bb55efe20bf | n_4b41f3bdba9c | Jalan Suniaraja | 299.7 | 25.8 | tidak |
| n_1bb55efe20bf | n_4c7cf1b41b86 | Jalan Perintis Kemerdekaan | 322.1 | 15.3 | tidak |
| n_1bb55efe20bf | n_c8bbdb848f1b | Jalan Suniaraja | 141.9 | 21.0 | tidak |
| n_1bcadfbc9217 | n_646986dc7977 | — | 259.4 | 33.2 | tidak |
| n_1bcadfbc9217 | n_ae1908d37a80 | — | 6.3 | 10.1 | tidak |
| n_1c4a5fc7cb7f | n_4636d9ded32a | — | 189.4 | 2.5 | tidak |
| n_1c4a5fc7cb7f | n_683f0670c7d4 | — | 8.5 | 9.9 | tidak |
| n_1c7aaed04647 | n_4ccdc7776800 | Jalan Alun-alun Timur | 180.4 | 146.6 | tidak |
| n_1c7aaed04647 | n_b8a6e71c25ab | Jalan Asia Afrika | 291.7 | 41.1 | tidak |
| n_1c7aaed04647 | n_c3ac3a32c87b | — | 177.8 | 39.6 | tidak |
| n_1c86b5639271 | n_44c6aaaa1f88 | — | 278.3 | 13.1 | tidak |
| n_1c86b5639271 | n_c68c71b66eb6 | Jalan Sumatra | 10.2 | 101.0 | tidak |
| n_1c86b5639271 | n_d5aef92b8941 | Jalan Sumatra | 196.1 | 42.0 | tidak |
| n_1c9cf0b3e18f | n_3bcac6976268 | Jalan Haji Pahruroji | 89.0 | 37.5 | tidak |
| n_1e603cc0d72c | n_11af747aa437 | — | 94.6 | 16.1 | tidak |
| n_1e603cc0d72c | n_a8d9d0fda45b | — | 273.8 | 26.3 | tidak |
| n_1e603cc0d72c | n_ce52cc20b1af | — | 208.1 | 49.2 | tidak |
| n_215468d4264f | n_670e2a03ac80 | — | 302.1 | 161.4 | tidak |
| n_2257937bc727 | n_a771eaa81b66 | — | 204.3 | 10.6 | tidak |
| n_2257937bc727 | n_e9b076b6e9a2 | — | 29.7 | 8.7 | tidak |
| n_230bd6386dd0 | n_31aeae3927fe | — | 176.5 | 48.2 | tidak |
| n_2343ccc81255 | n_6975b8741c76 | Gang Lebe | 271.8 | 63.8 | tidak |
| n_2343ccc81255 | n_bcdaf9538801 | Jalan Kebon Manggu | 5.0 | 96.5 | tidak |
| n_2343ccc81255 | n_df520ae94bcc | Jalan Kebon Manggu | 184.4 | 76.0 | tidak |
| n_2374e54da87b | n_def2bfc9db9f | — | 185.0 | 9.2 | tidak |
| n_2374e54da87b | n_e99fd56196ba | — | 94.5 | 59.1 | tidak |
| n_2377cbef30c1 | n_6856344b2f67 | — | 95.9 | 66.6 | tidak |
| n_237a1f762c67 | n_59d3dfb15f7f | Jalan Braga | 181.2 | 144.6 | tidak |
| n_23b288f2ec0c | n_355265788591 | — | 6.8 | 22.4 | tidak |
| n_23b288f2ec0c | n_72b28a17b364 | — | 239.7 | 35.6 | tidak |
| n_23b288f2ec0c | n_ba941315e691 | — | 179.3 | 17.4 | tidak |
| n_23baa5088755 | n_a58a42f4304d | — | 144.3 | 99.6 | tidak |
| n_23baa5088755 | n_b1e764f551a9 | — | 275.9 | 9.6 | tidak |
| n_23e3ec548c07 | n_24760710b3df | Jalan Asia Afrika | 275.9 | 4.4 | tidak |
| n_23e3ec548c07 | n_a58a42f4304d | — | 326.7 | 41.4 | tidak |
| n_23e3ec548c07 | n_b8a6e71c25ab | Jalan Asia Afrika | 97.9 | 2.7 | tidak |
| n_2462e09743ab | n_2462e09743ab | — | 93.1 | 81.1 | tidak |
| n_2462e09743ab | n_2462e09743ab | — | 182.5 | 81.1 | tidak |
| n_2462e09743ab | n_feb087253d7a | — | 17.3 | 10.2 | tidak |
| n_24760710b3df | n_23e3ec548c07 | Jalan Asia Afrika | 95.9 | 4.4 | tidak |
| n_24760710b3df | n_d9a23b164521 | Jalan Asia Afrika | 277.0 | 16.0 | tidak |
| n_24c5dc7f538a | n_155a8bccde9e | — | 95.7 | 4.1 | tidak |
| n_24c5dc7f538a | n_2f4c2ddd9608 | — | 343.1 | 63.7 | tidak |
| n_24f945fab589 | n_6a6b0a773638 | — | 273.2 | 6.7 | tidak |
| n_24f945fab589 | n_b1e764f551a9 | Jalan Banceuy | 6.7 | 59.8 | tidak |
| n_24f945fab589 | n_fb82a8642071 | Jalan Banceuy | 186.8 | 17.6 | tidak |
| n_257ad3ce20b7 | n_a1233182aa07 | — | 96.3 | 55.1 | tidak |
| n_26bbc027600f | n_5a433d5404d2 | Jalan Suniaraja | 86.1 | 17.7 | tidak |
| n_26bbc027600f | n_de72fc5e8b21 | — | 1.2 | 69.9 | tidak |
| n_26bbc027600f | n_fec89235493a | Jalan Suniaraja | 263.9 | 12.8 | tidak |
| n_27059c92f4bf | n_eb8377ba2c19 | — | 6.6 | 72.4 | tidak |
| n_27456302df50 | n_557dd4ae276c | — | 34.4 | 8.7 | tidak |
| n_27456302df50 | n_c624cc7fa7e8 | — | 278.7 | 86.0 | tidak |
| n_27456302df50 | n_c624cc7fa7e8 | — | 278.7 | 22.5 | tidak |
| n_28e762b2c11c | n_fa12f8e3c3b8 | Jalan Pecinan Lama | 205.8 | 33.8 | tidak |
| n_29031b6984d5 | n_0cfd65379dfa | — | 18.7 | 12.7 | tidak |
| n_29031b6984d5 | n_407c298d44d3 | Jalan Lembong | 113.6 | 31.3 | tidak |
| n_29031b6984d5 | n_46569bc2405c | Jalan Lembong | 293.8 | 29.4 | tidak |
| n_29272c854acc | n_9fa4dda19b7c | Jalan Cibadak | 276.8 | 72.7 | tidak |
| n_29272c854acc | n_a670fb914434 | Jalan Otto Iskandardinata | 3.9 | 141.9 | tidak |
| n_29272c854acc | n_cf0684b10157 | Jalan Otto Iskandardinata | 184.5 | 117.9 | tidak |
| n_29272c854acc | n_e439dc338784 | Jalan Dalem Kaum | 98.6 | 7.3 | tidak |
| n_2958285b88f0 | n_7b0d2d836be0 | Gang Sasak Gantung VII | 23.6 | 85.2 | tidak |
| n_298c25de3022 | n_43de68709046 | Jalan Alkateri | 6.5 | 114.4 | tidak |
| n_298c25de3022 | n_a670fb914434 | Jalan Asia Afrika | 276.6 | 107.5 | tidak |
| n_298c25de3022 | n_df0e33cd7eee | Jalan Asia Afrika | 96.5 | 95.2 | tidak |
| n_2a0d2cbdd6da | n_48b4194a2985 | — | 197.3 | 36.1 | tidak |
| n_2a0d2cbdd6da | n_49231f48d6d3 | — | 348.5 | 11.1 | tidak |
| n_2a0d2cbdd6da | n_d3808438c63a | — | 100.6 | 10.7 | tidak |
| n_2a87fc9cb9ce | n_4636d9ded32a | — | 78.1 | 117.8 | tidak |
| n_2a9434077e1e | n_39b472e07e2a | Jalan Lembong | 299.1 | 17.8 | tidak |
| n_2a9434077e1e | n_add52d27f796 | — | 119.0 | 72.6 | tidak |
| n_2a9434077e1e | n_add52d27f796 | Jalan Lembong | 119.0 | 14.4 | tidak |
| n_2afcdaa79bac | n_4b005d8c1239 | — | 197.2 | 9.0 | tidak |
| n_2afcdaa79bac | n_dd3005ab5b4a | — | 33.9 | 20.8 | tidak |
| n_2b3f1e051c90 | n_c6108c8cb768 | — | 316.5 | 47.3 | tidak |
| n_2bbd52339fef | n_2fa84b1985a5 | — | 347.9 | 22.0 | tidak |
| n_2c8615b3c3b5 | n_cfee106ed9cc | Jalan Cibuntut | 355.2 | 60.9 | tidak |
| n_2c8615b3c3b5 | n_e704fe432a6f | Jalan Cibuntut | 173.5 | 84.6 | tidak |
| n_2c8615b3c3b5 | n_f87fcb587383 | Jalan Cibuntut Dalam | 205.0 | 202.7 | tidak |
| n_2cf7da963a03 | n_3c9df0373bab | Jalan Kalipah Apo | 276.7 | 76.3 | tidak |
| n_2cf7da963a03 | n_47b7ae99a522 | Jalan Kalipah Apo | 96.5 | 44.5 | tidak |
| n_2cf7da963a03 | n_a9cc5a2cdda0 | — | 173.4 | 41.5 | tidak |
| n_2d1db28baa12 | n_4636d9ded32a | — | 101.7 | 7.5 | tidak |
| n_2d1db28baa12 | n_638353d00246 | — | 281.7 | 24.8 | tidak |
| n_2d1db28baa12 | n_dc7b1b67de70 | — | 5.1 | 3.7 | tidak |
| n_2d4a9609e291 | n_4de1bc72b70c | Jalan Asia Afrika | 97.5 | 23.7 | tidak |
| n_2d4a9609e291 | n_ba941315e691 | Jalan Asia Afrika | 276.6 | 22.8 | tidak |
| n_2d4a9609e291 | n_f7badb763a53 | — | 185.9 | 8.3 | tidak |
| n_2de895a04e89 | n_17a1911d5ca8 | Jalan Braga | 164.9 | 52.7 | tidak |
| n_2de895a04e89 | n_76ef5f003645 | Jalan Braga | 345.1 | 24.7 | tidak |
| n_2de895a04e89 | n_f8a34e6ae3ac | — | 74.3 | 6.5 | tidak |
| n_2e06dd84a83a | n_9bb032bfd97a | Jalan Braga | 344.7 | 73.4 | tidak |
| n_2e06dd84a83a | n_a02700074724 | — | 256.5 | 22.7 | tidak |
| n_2e06dd84a83a | n_c9dba40ecbc6 | Jalan Braga | 164.7 | 49.9 | tidak |
| n_2e2c31f24c71 | n_2f4c2ddd9608 | — | 205.5 | 77.5 | tidak |
| n_2e2c31f24c71 | n_af88df2e287a | — | 164.7 | 78.8 | tidak |
| n_2e2c31f24c71 | n_cddde7853ef9 | — | 3.3 | 23.6 | tidak |
| n_2e458dd5499d | n_462d90d31b56 | — | 275.1 | 9.8 | tidak |
| n_2e458dd5499d | n_c6108c8cb768 | — | 95.2 | 6.8 | tidak |
| n_2e6a62408c73 | n_7956f8655af1 | Jalan Merdeka | 184.9 | 71.8 | tidak |
| n_2e6a62408c73 | n_93f2e547444d | Jalan Merdeka | 4.4 | 15.4 | tidak |
| n_2e6a62408c73 | n_c3d7c3c376e5 | — | 54.7 | 26.1 | tidak |
| n_2f39e0d6d4ad | n_f471caeade2f | Jalan Stasiun Timur | 125.9 | 74.2 | tidak |
| n_2f3cc07b03cc | n_121447a672ae | Jalan Otto Iskandardinata | 184.1 | 22.8 | tidak |
| n_2f3cc07b03cc | n_37c2276b1017 | Jalan Mayor Sunarya K | 275.0 | 105.2 | tidak |
| n_2f3cc07b03cc | n_b2a8ee6ace2c | Jalan Otto Iskandardinata | 3.9 | 26.6 | tidak |
| n_2f4c2ddd9608 | n_24c5dc7f538a | — | 163.1 | 63.7 | tidak |
| n_2f4c2ddd9608 | n_2e2c31f24c71 | — | 25.5 | 77.5 | tidak |
| n_2f4c2ddd9608 | n_af88df2e287a | — | 96.2 | 43.5 | tidak |
| n_2fa2418240a1 | n_acc813edad5e | — | 0.7 | 27.5 | tidak |
| n_2fa84b1985a5 | n_1234ed64058d | — | 96.0 | 8.3 | tidak |
| n_2fa84b1985a5 | n_2bbd52339fef | — | 167.9 | 22.0 | tidak |
| n_2fa84b1985a5 | n_de01911fa3fa | — | 276.3 | 30.8 | tidak |
| n_2fabf65a9f60 | n_4a3ed80d8cbf | Jalan Kalipah Apo | 276.5 | 53.2 | tidak |
| n_2fabf65a9f60 | n_5272d78d7391 | Jalan Kalipah Apo | 97.6 | 15.7 | tidak |
| n_2fd5a7f7315e | n_0739e24ee5cd | Jalan Banceuy | 185.6 | 12.9 | tidak |
| n_2fd5a7f7315e | n_af83713cec40 | Jalan Belakang Factory | 96.6 | 51.0 | tidak |
| n_2fd5a7f7315e | n_b1c7e97e4e2b | Jalan Banceuy | 5.2 | 116.7 | tidak |
| n_2fdbfd208139 | n_721268ea2a49 | Jalan Kebon Jati | 268.0 | 413.8 | tidak |
| n_2fdbfd208139 | n_7d3c0818a821 | Jalan Suniaraja | 82.8 | 14.5 | tidak |
| n_2fdbfd208139 | n_897fe9db838b | Jalan Dulatip | 177.3 | 131.0 | tidak |
| n_300da12b5383 | n_0b24d9a94266 | — | 177.1 | 89.0 | tidak |
| n_300da12b5383 | n_b845703898d7 | Jalan Tera | 277.2 | 24.3 | tidak |
| n_300da12b5383 | n_e55ee68fd14b | Jalan Tera | 98.1 | 49.4 | tidak |
| n_3085009c709d | n_44c6aaaa1f88 | — | 98.2 | 8.2 | tidak |
| n_3085009c709d | n_8c154d532e01 | — | 278.2 | 37.7 | tidak |
| n_3085009c709d | n_d869bba985a1 | — | 181.5 | 36.9 | tidak |
| n_30ff7b97e226 | n_31fb17cd9374 | — | 190.1 | 9.8 | tidak |
| n_30ff7b97e226 | n_d7bc72a8583d | Jalan Naripan | 100.3 | 44.8 | tidak |
| n_30ff7b97e226 | n_faaaf131caa3 | Jalan Naripan | 280.2 | 21.5 | tidak |
| n_31aeae3927fe | n_08421afc3d8e | — | 257.5 | 24.0 | tidak |
| n_31aeae3927fe | n_230bd6386dd0 | — | 356.5 | 48.2 | tidak |
| n_31aeae3927fe | n_995b0484509e | — | 89.2 | 31.6 | tidak |
| n_31e1ef29de06 | n_6f70ffad133d | Gang Suniaraja | 209.0 | 65.6 | tidak |
| n_31e1ef29de06 | n_b1fb6b4b4184 | Gang Suniaraja | 352.2 | 83.4 | tidak |
| n_31e1ef29de06 | n_c17781fc1aab | Gang Cikapundung | 95.3 | 89.2 | tidak |
| n_31fb17cd9374 | n_30ff7b97e226 | — | 10.1 | 9.8 | tidak |
| n_31fb17cd9374 | n_70e14e08e343 | — | 250.6 | 27.8 | tidak |
| n_32220d0f4373 | n_424a2d5fafb9 | Jalan Tera | 96.6 | 38.6 | tidak |
| n_32220d0f4373 | n_6614aed69fba | — | 183.9 | 58.2 | tidak |
| n_32220d0f4373 | n_c4d8477d801b | Jalan Tera | 280.7 | 7.3 | tidak |
| n_332ccc4bc7b6 | n_472378187dd4 | Jalan Pangarang Dalam I | 179.1 | 56.2 | tidak |
| n_332ccc4bc7b6 | n_e14f3272a905 | Jalan Pangarang Dalam I | 271.8 | 45.3 | tidak |
| n_33514e2ff448 | n_4b580076ac4c | Gang Durahman | 280.4 | 127.7 | tidak |
| n_33514e2ff448 | n_89d1ed96a45c | — | 117.9 | 42.5 | tidak |
| n_33514e2ff448 | n_ee6593cb02df | Gang Durahman | 279.9 | 1.9 | tidak |
| n_3358349e9411 | n_f2946ea912c6 | — | 79.7 | 60.1 | tidak |
| n_33d3c347421f | n_349fc1a95034 | Jalan Asia Afrika | 96.3 | 57.7 | tidak |
| n_33d3c347421f | n_79ae8269af94 | Jalan Asia Afrika | 276.4 | 24.7 | tidak |
| n_33d3c347421f | n_9c9e2e5171cb | — | 174.3 | 15.4 | tidak |
| n_343f046dfc8f | n_650427c66848 | Jalan Dulatip | 2.6 | 31.9 | tidak |
| n_343f046dfc8f | n_ab5bd5ac19d4 | Jalan Cibadak | 96.7 | 69.2 | tidak |
| n_343f046dfc8f | n_eba057a7b80a | Jalan Cibadak | 276.6 | 401.4 | tidak |
| n_347b296798e8 | n_7d13ec0956b9 | Jalan Kautamaan Istri | 98.3 | 56.8 | tidak |
| n_347b296798e8 | n_9205698ba61c | Jalan Kautamaan Istri | 277.4 | 23.3 | tidak |
| n_347b296798e8 | n_f612361169d3 | — | 186.0 | 35.7 | tidak |
| n_34815f0ebb6a | n_4c732af709d0 | Jalan Kepatihan | 277.1 | 166.3 | tidak |
| n_34815f0ebb6a | n_a3744af2c7fd | Jalan Kepatihan | 21.4 | 64.2 | tidak |
| n_3495d92d7276 | n_df27e04577b5 | Gang Ardisasmita | 129.0 | 52.8 | tidak |
| n_349fc1a95034 | n_33d3c347421f | Jalan Asia Afrika | 276.3 | 57.7 | tidak |
| n_349fc1a95034 | n_52c38fd85576 | Jalan Asia Afrika | 96.8 | 43.7 | tidak |
| n_349fc1a95034 | n_ef7fb74a817d | Jalan Dr. Ir. Sukarno | 6.8 | 108.9 | tidak |
| n_34c59b1e171a | n_63d4530e4368 | — | 287.8 | 74.7 | tidak |
| n_34c59b1e171a | n_709a875abcb4 | — | 183.8 | 31.0 | tidak |
| n_34c59b1e171a | n_d246d49533ab | — | 96.4 | 8.1 | tidak |
| n_3528f8b7b2ea | n_1213fc4fcf32 | — | 310.4 | 6.2 | tidak |
| n_3528f8b7b2ea | n_85982270d1c9 | — | 180.4 | 11.3 | tidak |
| n_3528f8b7b2ea | n_8b305d758a02 | — | 14.6 | 74.6 | tidak |
| n_355265788591 | n_23b288f2ec0c | — | 186.8 | 22.4 | tidak |
| n_35fbd8f1fd70 | n_b4413cb8a722 | — | 348.7 | 34.1 | tidak |
| n_362606a856ed | n_a02700074724 | — | 78.8 | 8.3 | tidak |
| n_3701fa46953f | n_52796a8bf824 | Jalan Suniaraja | 79.6 | 139.8 | tidak |
| n_3701fa46953f | n_7eeb2e4d0f72 | — | 354.4 | 60.9 | tidak |
| n_3701fa46953f | n_a4486351afab | Jalan Suniaraja | 262.6 | 16.9 | tidak |
| n_37107a737ea0 | n_953522e868cf | Jalan Banceuy | 345.2 | 46.6 | tidak |
| n_37107a737ea0 | n_c17781fc1aab | Jalan Banceuy | 165.5 | 49.4 | tidak |
| n_37107a737ea0 | n_ece3c444887e | — | 75.8 | 41.8 | tidak |
| n_37911b1acdb4 | n_704bd1c235c8 | Gang Cikapundung | 277.0 | 9.2 | tidak |
| n_37911b1acdb4 | n_8bb3ebaee830 | — | 7.9 | 79.7 | tidak |
| n_37911b1acdb4 | n_b6bd478815d8 | Gang Cikapundung | 96.5 | 112.2 | tidak |
| n_37943582a5e2 | n_43cbba2d77d3 | — | 87.1 | 58.1 | tidak |
| n_37943582a5e2 | n_a2fd3cd87ac8 | Jalan Lengkong Besar | 139.8 | 98.7 | tidak |
| n_37943582a5e2 | n_dc226c2ca361 | Jalan Lengkong Besar | 325.0 | 30.7 | tidak |
| n_37c2276b1017 | n_2f3cc07b03cc | Jalan Mayor Sunarya K | 95.0 | 105.2 | tidak |
| n_37c2276b1017 | n_618d6b671d9e | Jalan Tamim | 182.1 | 44.3 | tidak |
| n_37c2276b1017 | n_e8fc8c879a8b | Jalan Tamim | 7.1 | 36.9 | tidak |
| n_381c6c2be048 | n_6761e196cdad | Jalan Dewi Sartika | 17.8 | 20.3 | tidak |
| n_381c6c2be048 | n_a3744af2c7fd | Jalan Dewi Sartika | 183.9 | 37.2 | tidak |
| n_3873735aeabc | n_11f474c4bd1f | — | 5.6 | 24.9 | tidak |
| n_3873735aeabc | n_7a03f5f5f299 | — | 160.7 | 23.0 | tidak |
| n_38abcfd28c4b | n_00abb23e7793 | Jalan Lengkong Kecil | 277.5 | 43.2 | tidak |
| n_38abcfd28c4b | n_9fe737bc0beb | Jalan Lengkong Kecil | 97.5 | 44.7 | tidak |
| n_38abcfd28c4b | n_ffe043200a0a | Jalan Bapa Supi | 189.5 | 60.9 | tidak |
| n_398cde2ac63b | n_4c732af709d0 | — | 6.2 | 5.2 | tidak |
| n_398cde2ac63b | n_a459b236bad8 | Jalan Kepatihan | 276.7 | 9.1 | tidak |
| n_398cde2ac63b | n_b5ab1301ce89 | — | 186.4 | 86.6 | tidak |
| n_398cde2ac63b | n_e7f71fa45c17 | Jalan Kepatihan | 97.2 | 171.6 | tidak |
| n_39b267afc56c | n_5794a4d9a5de | Gang Yuda | 7.0 | 95.1 | tidak |
| n_39b472e07e2a | n_2a9434077e1e | Jalan Lembong | 119.1 | 17.8 | tidak |
| n_39b472e07e2a | n_554432a66c6d | — | 26.1 | 10.9 | tidak |
| n_39b472e07e2a | n_a64d0362fde7 | Jalan Lembong | 292.7 | 25.2 | tidak |
| n_39ec1ea940c6 | n_5889b0397a34 | — | 89.4 | 9.3 | tidak |
| n_39ec1ea940c6 | n_7956f8655af1 | Jalan Merdeka | 5.7 | 15.8 | tidak |
| n_39ec1ea940c6 | n_aee0e38f99b1 | Jalan Merdeka | 190.3 | 28.4 | tidak |
| n_39f9f890269e | n_4b41f3bdba9c | Jalan Perintis Kemerdekaan | 125.4 | 11.5 | tidak |
| n_39f9f890269e | n_9d0d681b7fee | Jalan Perintis Kemerdekaan | 304.7 | 25.6 | tidak |
| n_3a3cb97c9deb | n_7d57eb0ed611 | Jalan Dulatip | 8.2 | 78.1 | tidak |
| n_3a3cb97c9deb | n_ac1c7806d05c | Jalan Dulatip | 190.0 | 7.0 | tidak |
| n_3a3cb97c9deb | n_e7593d813deb | — | 343.9 | 40.9 | tidak |
| n_3a75a8922125 | n_6903682cf85a | — | 108.5 | 8.6 | tidak |
| n_3a75a8922125 | n_dbe771bc685c | — | 320.2 | 107.0 | tidak |
| n_3b7c7f33c12f | n_bc3e1ba44322 | — | 7.4 | 2.3 | tidak |
| n_3b7c7f33c12f | n_c6108c8cb768 | — | 229.9 | 54.6 | tidak |
| n_3bcac6976268 | n_1091617dd72c | Jalan Dulatip | 4.6 | 61.3 | tidak |
| n_3bcac6976268 | n_1c9cf0b3e18f | Jalan Haji Pahruroji | 269.0 | 37.5 | tidak |
| n_3bcac6976268 | n_67db16f33dd5 | Jalan Haji Pahruroji | 92.0 | 60.2 | tidak |
| n_3bcac6976268 | n_f97bb8155303 | Jalan Dulatip | 185.1 | 80.6 | tidak |
| n_3bda517b927f | n_3d61618e2d36 | Jalan Lengkong Besar | 140.4 | 73.6 | tidak |
| n_3bda517b927f | n_9be0f27710e2 | Jalan Sasak Gantung | 268.4 | 41.9 | tidak |
| n_3bda517b927f | n_a2fd3cd87ac8 | Jalan Lengkong Besar | 320.1 | 7.1 | tidak |
| n_3c23c12f9b4a | n_e1ebe0b64457 | — | 276.7 | 10.9 | tidak |
| n_3c903bfcbab4 | n_4b41f3bdba9c | Jalan Suniaraja | 95.3 | 9.8 | tidak |
| n_3c903bfcbab4 | n_8bc11adb9ace | Jalan Suniaraja | 273.0 | 21.0 | tidak |
| n_3c9df0373bab | n_2cf7da963a03 | Jalan Kalipah Apo | 96.7 | 76.3 | tidak |
| n_3c9df0373bab | n_5272d78d7391 | Jalan Kalipah Apo | 275.4 | 13.9 | tidak |
| n_3c9df0373bab | n_59bdafb888a9 | — | 3.5 | 81.3 | tidak |
| n_3c9df0373bab | n_d92fc8b7256e | Jalan Kebon Manggu | 186.6 | 2.0 | tidak |
| n_3d61618e2d36 | n_3bda517b927f | Jalan Lengkong Besar | 320.4 | 73.6 | tidak |
| n_3d61618e2d36 | n_b4413cb8a722 | — | 265.0 | 187.2 | tidak |
| n_3d61618e2d36 | n_de734cec8b6c | — | 104.1 | 51.5 | tidak |
| n_3d61618e2d36 | n_e7bb6294081a | Jalan Lengkong Besar | 162.9 | 27.5 | tidak |
| n_3e56482150af | n_11bb6edf7447 | Jalan ABC | 99.9 | 26.5 | tidak |
| n_3e56482150af | n_faa7de0a4d5c | Jalan ABC | 292.2 | 15.2 | tidak |
| n_3efff409961a | n_404667876830 | — | 182.5 | 7.0 | tidak |
| n_3efff409961a | n_8ee6e1bf5b94 | — | 3.1 | 37.1 | tidak |
| n_3f62dcaa4941 | n_60121a1d0ae9 | — | 5.6 | 65.6 | tidak |
| n_3fbacc92ba75 | n_56d2c2d472d3 | — | 276.2 | 6.6 | tidak |
| n_3fbacc92ba75 | n_97d5f70e4578 | — | 99.3 | 9.9 | tidak |
| n_4000a407b832 | n_59bdafb888a9 | Jalan Karanganyar | 277.3 | 47.0 | tidak |
| n_4000a407b832 | n_9fa4dda19b7c | Jalan Kote | 5.5 | 117.1 | tidak |
| n_4000a407b832 | n_cf0684b10157 | Jalan Karanganyar | 97.4 | 74.7 | tidak |
| n_404667876830 | n_3efff409961a | — | 2.5 | 7.0 | tidak |
| n_404667876830 | n_6e8c2ec8d015 | Jalan Dalem Kaum | 96.7 | 8.3 | tidak |
| n_404667876830 | n_ba39394ba6e0 | Jalan Dalem Kaum | 276.7 | 63.1 | tidak |
| n_4057807057f5 | n_e7448b64f435 | Gang Sasak Gantung IV | 77.2 | 41.1 | tidak |
| n_407c298d44d3 | n_06850bd867fb | — | 7.9 | 10.5 | tidak |
| n_407c298d44d3 | n_29031b6984d5 | Jalan Lembong | 293.6 | 31.3 | tidak |
| n_407c298d44d3 | n_aee0e38f99b1 | Jalan Lembong | 113.7 | 43.4 | tidak |
| n_41834b8d3a4c | n_0e32f8200fe5 | Jalan Lembong | 116.3 | 28.4 | tidak |
| n_41834b8d3a4c | n_a0d5b65b9b49 | Jalan Markoni | 179.8 | 28.7 | tidak |
| n_41834b8d3a4c | n_f1a0751d0787 | Jalan Lembong | 297.2 | 12.7 | tidak |
| n_41eaad2c41db | n_4c7cf1b41b86 | Jalan Perintis Kemerdekaan | 166.5 | 50.9 | tidak |
| n_41eaad2c41db | n_59d3dfb15f7f | Jalan Viaduct | 95.1 | 176.3 | tidak |
| n_41eaad2c41db | n_65aa7a94cf1e | Jalan Perintis Kemerdekaan | 5.7 | 7.0 | tidak |
| n_4227b4990df2 | n_704500ff53a9 | — | 65.3 | 77.4 | tidak |
| n_4227b4990df2 | n_c2fbfb84edab | — | 18.5 | 25.4 | tidak |
| n_4227b4990df2 | n_f1a0751d0787 | — | 208.7 | 68.3 | tidak |
| n_424a2d5fafb9 | n_32220d0f4373 | Jalan Tera | 276.6 | 38.6 | tidak |
| n_424a2d5fafb9 | n_b845703898d7 | — | 97.2 | 95.0 | tidak |
| n_424a2d5fafb9 | n_b845703898d7 | Jalan Tera | 97.2 | 22.2 | tidak |
| n_4300eacd830e | n_5d18c032cf55 | — | 4.9 | 21.2 | tidak |
| n_4300eacd830e | n_be8a0ae2b555 | Jalan Asia Afrika | 97.5 | 13.3 | tidak |
| n_4300eacd830e | n_cee3fa49e05b | Jalan Asia Afrika | 279.0 | 11.3 | tidak |
| n_433d7265c972 | n_4df2bf23ff55 | Gang Haji Muhammad | 13.8 | 78.4 | tidak |
| n_433d7265c972 | n_c07f9654254f | Gang Disan | 283.8 | 28.7 | tidak |
| n_433d7265c972 | n_ea365fcaed26 | Gang Disan | 101.4 | 73.8 | tidak |
| n_43407725f974 | n_c1a8a90afcda | — | 151.5 | 35.2 | tidak |
| n_434680246852 | n_582733a0d230 | Jalan Pasundan | 3.2 | 21.5 | tidak |
| n_434680246852 | n_cffe56796f65 | Jalan Pasundan | 183.9 | 18.1 | tidak |
| n_434680246852 | n_f9895e229e73 | — | 273.0 | 42.0 | tidak |
| n_43a0e4fde24d | n_582733a0d230 | Gang Bapak Uhon | 272.4 | 23.2 | tidak |
| n_43aabd4a031f | n_16cdc3fe85f2 | — | 190.8 | 11.2 | tidak |
| n_43aabd4a031f | n_63372fc3e2a8 | — | 14.5 | 47.9 | tidak |
| n_43cbba2d77d3 | n_37943582a5e2 | — | 267.1 | 58.1 | tidak |
| n_43cbba2d77d3 | n_bfd30c29786d | — | 176.6 | 7.5 | tidak |
| n_43de68709046 | n_053c4d5e4699 | — | 284.0 | 89.8 | tidak |
| n_43de68709046 | n_298c25de3022 | Jalan Alkateri | 186.5 | 114.4 | tidak |
| n_43de68709046 | n_93b74013c96f | Jalan Alkateri | 5.0 | 59.0 | tidak |
| n_442ac003c0da | n_de01911fa3fa | — | 95.5 | 16.9 | tidak |
| n_44c6aaaa1f88 | n_1c86b5639271 | — | 98.3 | 13.1 | tidak |
| n_44c6aaaa1f88 | n_3085009c709d | — | 278.2 | 8.2 | tidak |
| n_45cc96547103 | n_64a2da5f903a | — | 214.2 | 5.2 | tidak |
| n_45cc96547103 | n_c20c801801cd | — | 24.3 | 100.9 | tidak |
| n_45cc96547103 | n_e9b076b6e9a2 | — | 298.2 | 65.8 | tidak |
| n_462d90d31b56 | n_2e458dd5499d | — | 95.1 | 9.8 | tidak |
| n_462d90d31b56 | n_7c4d3b8dc864 | Jalan Lengkong Besar | 7.4 | 42.3 | tidak |
| n_462d90d31b56 | n_ac5ce3d2bd7d | Jalan Lengkong Besar | 186.9 | 33.9 | tidak |
| n_4636d9ded32a | n_1c4a5fc7cb7f | — | 9.4 | 2.5 | tidak |
| n_4636d9ded32a | n_2a87fc9cb9ce | — | 258.1 | 117.8 | tidak |
| n_4636d9ded32a | n_2d1db28baa12 | — | 281.7 | 7.5 | tidak |
| n_4638e0f51487 | n_1091617dd72c | Jalan Dulatip | 180.1 | 89.1 | tidak |
| n_4638e0f51487 | n_17c8def345b5 | Jalan Haji Durasid | 93.6 | 125.1 | tidak |
| n_4638e0f51487 | n_4e8077dc78f5 | Jalan Dulatip | 0.4 | 59.7 | tidak |
| n_46569bc2405c | n_29031b6984d5 | Jalan Lembong | 113.8 | 29.4 | tidak |
| n_46569bc2405c | n_57e476f9bafe | Jalan Lembong | 317.8 | 38.3 | tidak |
| n_46569bc2405c | n_9bb032bfd97a | Jalan Lembong | 226.4 | 32.4 | tidak |
| n_4677ac462707 | n_5a3aa1980ee0 | Jalan Dalem Kaum | 276.7 | 71.5 | tidak |
| n_4677ac462707 | n_794ed9fc2ae8 | Jalan Dalem Kaum | 96.9 | 53.6 | tidak |
| n_4677ac462707 | n_c7d293ac6340 | — | 6.0 | 10.4 | tidak |
| n_469603d604df | n_857b42d8cfe7 | — | 167.2 | 19.7 | tidak |
| n_469d35ba4a71 | n_aac05ee4abae | — | 15.5 | 25.5 | tidak |
| n_46c565c62384 | n_5edc1fcaff7e | Jalan Naripan | 280.1 | 80.9 | tidak |
| n_46c565c62384 | n_683f0670c7d4 | Jalan Naripan | 100.8 | 8.1 | tidak |
| n_46c565c62384 | n_cf669bba7ac7 | — | 346.4 | 181.6 | tidak |
| n_46c565c62384 | n_dc7b1b67de70 | — | 186.2 | 8.6 | tidak |
| n_46ca21df7df6 | n_b7ab342f598f | Jalan Buton | 277.1 | 157.6 | tidak |
| n_47024e083b4a | n_92db2d96772f | Jalan Otto Iskandardinata | 184.6 | 95.1 | tidak |
| n_47024e083b4a | n_b1fb6b4b4184 | Jalan Pecinan Lama | 88.3 | 137.9 | tidak |
| n_47024e083b4a | n_f109f70939f8 | Jalan Otto Iskandardinata | 2.9 | 66.2 | tidak |
| n_472378187dd4 | n_332ccc4bc7b6 | Jalan Pangarang Dalam I | 359.1 | 56.2 | tidak |
| n_472378187dd4 | n_9ffe2760d7ef | — | 94.4 | 73.7 | tidak |
| n_472378187dd4 | n_d917294357f3 | — | 276.0 | 70.3 | tidak |
| n_4792318d7526 | n_7c33ae63b15c | Jalan Kautamaan Istri | 235.8 | 7.5 | tidak |
| n_4792318d7526 | n_ef7360d8bafe | Jalan Kautamaan Istri | 65.8 | 12.8 | tidak |
| n_47b7ae99a522 | n_1a54ee3a44cf | Jalan Otto Iskandardinata | 4.1 | 71.7 | tidak |
| n_47b7ae99a522 | n_2cf7da963a03 | Jalan Kalipah Apo | 276.5 | 44.5 | tidak |
| n_47b7ae99a522 | n_54ddedd1d77b | Jalan Otto Iskandardinata | 183.6 | 11.4 | tidak |
| n_47dc93cfd4eb | n_0f36a3c10ef9 | Jalan ABC | 115.8 | 154.9 | tidak |
| n_47dc93cfd4eb | n_659bd7c6dc24 | — | 187.1 | 13.4 | tidak |
| n_47dc93cfd4eb | n_b1c7e97e4e2b | Jalan ABC | 269.5 | 51.2 | tidak |
| n_48695ab9537c | n_4b005d8c1239 | Gang Arnadi | 92.6 | 69.3 | tidak |
| n_48695ab9537c | n_89d1ed96a45c | Jalan Nursijan | 10.7 | 20.8 | tidak |
| n_48695ab9537c | n_f1be9e3fb112 | Jalan Nursijan | 178.5 | 17.6 | tidak |
| n_4890641db143 | n_57d6f464357f | — | 277.6 | 11.5 | tidak |
| n_4890641db143 | n_ce58125dadbf | — | 162.8 | 56.8 | tidak |
| n_48b4194a2985 | n_2a0d2cbdd6da | — | 17.3 | 36.1 | tidak |
| n_48b4194a2985 | n_5e2d4abc1c3d | — | 347.4 | 65.2 | tidak |
| n_48b4194a2985 | n_91e06185ef7d | — | 127.8 | 19.2 | tidak |
| n_490bc919b4a5 | n_490bc919b4a5 | — | 96.3 | 90.0 | tidak |
| n_490bc919b4a5 | n_490bc919b4a5 | — | 143.9 | 90.0 | tidak |
| n_490bc919b4a5 | n_4c7cf1b41b86 | — | 274.0 | 22.6 | tidak |
| n_49231f48d6d3 | n_2a0d2cbdd6da | — | 168.5 | 11.1 | tidak |
| n_49231f48d6d3 | n_5e2d4abc1c3d | — | 280.0 | 19.7 | tidak |
| n_49231f48d6d3 | n_d47198ffcebc | — | 7.4 | 33.3 | tidak |
| n_493432ce9082 | n_757677879166 | Jalan Veteran | 295.1 | 168.1 | tidak |
| n_4944a71bac84 | n_54b7ed91430e | Jalan Dalem Kaum | 93.1 | 8.4 | tidak |
| n_4944a71bac84 | n_5c15bf36c02e | Jalan Dewi Sartika | 187.0 | 127.2 | tidak |
| n_4981ec5d96a0 | n_4fce4f768e08 | — | 93.9 | 39.5 | tidak |
| n_4981ec5d96a0 | n_7631cb27fc9b | — | 305.0 | 71.0 | tidak |
| n_4981ec5d96a0 | n_8970b2888bcf | — | 275.4 | 60.8 | tidak |
| n_4a3ed80d8cbf | n_2fabf65a9f60 | Jalan Kalipah Apo | 96.5 | 53.2 | tidak |
| n_4a3ed80d8cbf | n_a45f42fc580f | — | 197.8 | 3.4 | tidak |
| n_4a3ed80d8cbf | n_d8edfe8e2e0b | Jalan Kalipah Apo | 276.1 | 375.1 | tidak |
| n_4ac8145b3ec7 | n_97e2bb49e9ec | Jalan Rd Kartabrata | 92.0 | 109.2 | tidak |
| n_4b005d8c1239 | n_2afcdaa79bac | — | 17.2 | 9.0 | tidak |
| n_4b005d8c1239 | n_48695ab9537c | Gang Arnadi | 272.6 | 69.3 | tidak |
| n_4b005d8c1239 | n_b7215a095dc9 | — | 100.2 | 45.2 | tidak |
| n_4b41f3bdba9c | n_1bb55efe20bf | Jalan Suniaraja | 119.7 | 25.8 | tidak |
| n_4b41f3bdba9c | n_39f9f890269e | Jalan Perintis Kemerdekaan | 305.4 | 11.5 | tidak |
| n_4b41f3bdba9c | n_3c903bfcbab4 | Jalan Suniaraja | 275.3 | 9.8 | tidak |
| n_4b580076ac4c | n_33514e2ff448 | Gang Durahman | 100.4 | 127.7 | tidak |
| n_4b580076ac4c | n_70147c73f495 | — | 278.3 | 9.7 | tidak |
| n_4b580076ac4c | n_ee6593cb02df | — | 100.5 | 76.6 | tidak |
| n_4c0a3eae2691 | n_ef08b38968d6 | Gang Sasak Gantung I | 319.7 | 40.8 | tidak |
| n_4c732af709d0 | n_34815f0ebb6a | Jalan Kepatihan | 97.1 | 166.3 | tidak |
| n_4c732af709d0 | n_398cde2ac63b | — | 186.2 | 5.2 | tidak |
| n_4c732af709d0 | n_51e767c8ad48 | Jalan Kepatihan | 273.0 | 9.2 | tidak |
| n_4c7cf1b41b86 | n_1bb55efe20bf | Jalan Perintis Kemerdekaan | 142.1 | 15.3 | tidak |
| n_4c7cf1b41b86 | n_41eaad2c41db | Jalan Perintis Kemerdekaan | 346.5 | 50.9 | tidak |
| n_4c7cf1b41b86 | n_490bc919b4a5 | — | 94.0 | 22.6 | tidak |
| n_4c81165bc29a | n_0c3874ae9765 | — | 181.6 | 3.6 | tidak |
| n_4c81165bc29a | n_b1b81b30c817 | — | 0.3 | 24.9 | tidak |
| n_4c9d719a5fb0 | n_988007eb2996 | Jalan Karanganyar | 95.8 | 411.1 | tidak |
| n_4cb31958daf4 | n_6f380da9d6e5 | Gang Marhayi | 97.7 | 131.0 | tidak |
| n_4cb31958daf4 | n_b404decc4346 | Jalan Bapa Supi | 183.9 | 52.2 | tidak |
| n_4cb31958daf4 | n_c5a675efd860 | Jalan Bapa Supi | 2.2 | 58.1 | tidak |
| n_4cb31958daf4 | n_f71883e30659 | Jalan Abdul Sukur | 277.6 | 8.1 | tidak |
| n_4ccdc7776800 | n_0c66ba30cc87 | Jalan Dalem Kaum | 96.7 | 17.9 | tidak |
| n_4ccdc7776800 | n_1c7aaed04647 | Jalan Alun-alun Timur | 0.4 | 146.6 | tidak |
| n_4ccdc7776800 | n_7991aae98699 | Jalan Dalem Kaum | 276.0 | 9.4 | tidak |
| n_4ce1014881d1 | n_c28272b710a7 | — | 184.5 | 21.8 | tidak |
| n_4d0f3290ee27 | n_fd38e7184c7e | Gang Awi Wulung | 1.6 | 24.9 | tidak |
| n_4d3485b93b4e | n_61df7d104c9e | Jalan Kejaksaan | 98.5 | 68.4 | tidak |
| n_4d3485b93b4e | n_b4a06f7e2e75 | Jalan Telepon | 2.4 | 160.2 | tidak |
| n_4d3485b93b4e | n_cf669bba7ac7 | Jalan Kejaksaan | 258.8 | 37.6 | tidak |
| n_4d3d07c0f281 | n_753aa61b2c4a | Gang Awi Wulung | 111.7 | 19.3 | tidak |
| n_4d4b640bf85c | n_90d6ac1f1e63 | Jalan Pangarang Bawah I | 81.6 | 22.2 | tidak |
| n_4d8f018f8059 | n_05f551c0ab54 | Jalan Ciguriang | 4.9 | 22.4 | tidak |
| n_4d8f018f8059 | n_52139c89badc | Jalan Ciguriang | 177.0 | 63.8 | tidak |
| n_4d8f018f8059 | n_8970b2888bcf | — | 106.3 | 85.6 | tidak |
| n_4de1bc72b70c | n_2d4a9609e291 | Jalan Asia Afrika | 277.5 | 23.7 | tidak |
| n_4de1bc72b70c | n_63d4530e4368 | — | 186.3 | 9.1 | tidak |
| n_4de1bc72b70c | n_c547a23eee9f | Jalan Asia Afrika | 96.9 | 43.8 | tidak |
| n_4de1bc72b70c | n_fe9e01cded63 | — | 6.8 | 9.8 | tidak |
| n_4deef5da3af7 | n_52796a8bf824 | Jalan Otto Iskandardinata | 184.8 | 53.5 | tidak |
| n_4deef5da3af7 | n_ca9404f8be15 | Jalan Otto Iskandardinata | 4.6 | 59.7 | tidak |
| n_4df2bf23ff55 | n_433d7265c972 | Gang Haji Muhammad | 193.8 | 78.4 | tidak |
| n_4df2bf23ff55 | n_8d18d36a2b1d | Jalan Pasundan | 104.0 | 58.4 | tidak |
| n_4df2bf23ff55 | n_cffe56796f65 | Jalan Pasundan | 3.9 | 40.5 | tidak |
| n_4e1c397fa2b9 | n_650427c66848 | — | 138.7 | 62.0 | tidak |
| n_4e8077dc78f5 | n_4638e0f51487 | Jalan Dulatip | 180.4 | 59.7 | tidak |
| n_4e8077dc78f5 | n_6cec204c4c37 | — | 88.2 | 43.4 | tidak |
| n_4e8077dc78f5 | n_97e2bb49e9ec | Jalan Dulatip | 0.4 | 6.2 | tidak |
| n_4ee63e087a89 | n_b5a911ac4b46 | Jalan Sasak Gantung | 270.7 | 7.7 | tidak |
| n_4ee63e087a89 | n_c71a8de46295 | — | 3.3 | 8.4 | tidak |
| n_4ee63e087a89 | n_d8659808cdc0 | Jalan Sasak Gantung | 94.4 | 24.8 | tidak |
| n_4fce4f768e08 | n_4981ec5d96a0 | — | 273.9 | 39.5 | tidak |
| n_4fce4f768e08 | n_ba0aae41e684 | Jalan Dewi Sartika | 185.7 | 16.9 | tidak |
| n_4fce4f768e08 | n_f117c8e79eec | Jalan Dewi Sartika | 5.4 | 77.8 | tidak |
| n_5092739963f5 | n_e3c945926846 | — | 69.8 | 61.0 | tidak |
| n_5101a027ec99 | n_1091617dd72c | Jalan Ence Azis | 97.9 | 450.6 | tidak |
| n_513081b8730e | n_9f91503d139e | Jalan Sasak Gantung | 273.3 | 37.9 | tidak |
| n_513081b8730e | n_bef8f6191d5e | Jalan Sasak Gantung | 90.4 | 20.7 | tidak |
| n_51e767c8ad48 | n_4c732af709d0 | Jalan Kepatihan | 93.0 | 9.2 | tidak |
| n_51e767c8ad48 | n_a459b236bad8 | — | 185.9 | 4.6 | tidak |
| n_51e767c8ad48 | n_bc84f7748b5c | — | 9.0 | 114.9 | tidak |
| n_51e767c8ad48 | n_cf0684b10157 | Jalan Kepatihan | 275.2 | 69.2 | tidak |
| n_52139c89badc | n_4d8f018f8059 | Jalan Ciguriang | 357.0 | 63.8 | tidak |
| n_52139c89badc | n_7286aeb1b4eb | Jalan Ciguriang | 190.7 | 66.0 | tidak |
| n_52139c89badc | n_e1ebe0b64457 | — | 95.4 | 58.9 | tidak |
| n_5272d78d7391 | n_2fabf65a9f60 | Jalan Kalipah Apo | 277.6 | 15.7 | tidak |
| n_5272d78d7391 | n_3c9df0373bab | Jalan Kalipah Apo | 95.4 | 13.9 | tidak |
| n_52796a8bf824 | n_126f3806e9bd | Jalan Suniaraja | 79.5 | 80.9 | tidak |
| n_52796a8bf824 | n_3701fa46953f | Jalan Suniaraja | 259.6 | 139.8 | tidak |
| n_52796a8bf824 | n_4deef5da3af7 | Jalan Otto Iskandardinata | 4.8 | 53.5 | tidak |
| n_52796a8bf824 | n_f109f70939f8 | Jalan Otto Iskandardinata | 185.2 | 112.5 | tidak |
| n_52c38fd85576 | n_349fc1a95034 | Jalan Asia Afrika | 276.8 | 43.7 | tidak |
| n_52c38fd85576 | n_f15418fca279 | Jalan Asia Afrika | 96.6 | 10.6 | tidak |
| n_53665d34c520 | n_0836411d4b94 | Jalan Ciguriang | 5.8 | 2.6 | tidak |
| n_53665d34c520 | n_af2e9404baad | Jalan Ciguriang | 195.4 | 75.6 | tidak |
| n_53debf2023ff | n_6975b8741c76 | Gang Lebe | 98.2 | 36.8 | tidak |
| n_543256e11623 | n_5c9f54bc74cb | Jalan Pangarang Bawah IV | 109.6 | 46.3 | tidak |
| n_547b18259cab | n_63a154d328be | Jalan Dalem Kaum | 276.7 | 6.8 | tidak |
| n_547b18259cab | n_84377f6d6d9f | Jalan Dalem Kaum | 96.4 | 24.0 | tidak |
| n_548df1d953f0 | n_d9a23b164521 | Jalan Asia Afrika | 96.4 | 9.6 | tidak |
| n_548df1d953f0 | n_fb82a8642071 | Jalan Asia Afrika | 277.3 | 49.2 | tidak |
| n_54b7ed91430e | n_4944a71bac84 | Jalan Dalem Kaum | 273.1 | 8.4 | tidak |
| n_54b7ed91430e | n_6761e196cdad | Jalan Dewi Sartika | 280.8 | 14.5 | tidak |
| n_54b7ed91430e | n_c1ab3b9becd1 | Jalan Dalem Kaum | 95.9 | 60.1 | tidak |
| n_54ddedd1d77b | n_47b7ae99a522 | Jalan Otto Iskandardinata | 3.6 | 11.4 | tidak |
| n_54ddedd1d77b | n_88c9bc9cba34 | Jalan Otto Iskandardinata | 183.1 | 64.8 | tidak |
| n_54ddedd1d77b | n_b5ab1301ce89 | Jalan Simpang | 95.5 | 74.4 | tidak |
| n_554432a66c6d | n_39b472e07e2a | — | 206.1 | 10.9 | tidak |
| n_554432a66c6d | n_6a8bb3314b08 | — | 25.1 | 28.3 | tidak |
| n_554432a66c6d | n_857b42d8cfe7 | — | 299.4 | 37.8 | tidak |
| n_557dd4ae276c | n_187ba455f8c1 | — | 11.3 | 11.2 | tidak |
| n_557dd4ae276c | n_27456302df50 | — | 214.4 | 8.7 | tidak |
| n_56ad45e6e9c1 | n_fbaec23944eb | — | 359.9 | 34.2 | tidak |
| n_56d2c2d472d3 | n_11f474c4bd1f | — | 188.4 | 44.9 | tidak |
| n_56d2c2d472d3 | n_3fbacc92ba75 | — | 96.2 | 6.6 | tidak |
| n_56d2c2d472d3 | n_b1fda318f799 | — | 276.3 | 40.0 | tidak |
| n_5794a4d9a5de | n_39b267afc56c | Gang Yuda | 187.0 | 95.1 | tidak |
| n_5794a4d9a5de | n_60d6bbe4049d | — | 102.0 | 44.1 | tidak |
| n_5794a4d9a5de | n_c585768ff077 | Gang Yuda | 10.9 | 77.2 | tidak |
| n_57d6f464357f | n_4890641db143 | — | 97.6 | 11.5 | tidak |
| n_57d6f464357f | n_a81af2b33e85 | — | 279.2 | 12.0 | tidak |
| n_57e476f9bafe | n_46569bc2405c | Jalan Lembong | 137.8 | 38.3 | tidak |
| n_57e476f9bafe | n_59d3dfb15f7f | Jalan Braga | 1.0 | 79.7 | tidak |
| n_57e476f9bafe | n_a600a31bc496 | Jalan Braga | 197.5 | 41.7 | tidak |
| n_582733a0d230 | n_434680246852 | Jalan Pasundan | 183.2 | 21.5 | tidak |
| n_582733a0d230 | n_43a0e4fde24d | Gang Bapak Uhon | 92.4 | 23.2 | tidak |
| n_582733a0d230 | n_6990fd7cf8ef | Jalan Pasundan | 3.6 | 37.4 | tidak |
| n_5889b0397a34 | n_39ec1ea940c6 | — | 269.4 | 9.3 | tidak |
| n_5889b0397a34 | n_bdbb93f5186a | — | 130.9 | 77.5 | tidak |
| n_5889b0397a34 | n_ca5c4be816b9 | — | 7.2 | 42.7 | tidak |
| n_59a5d006eeb7 | n_89e12ded4b8e | Jalan Pasar Utara | 95.3 | 131.5 | tidak |
| n_59a5d006eeb7 | n_e3c945926846 | Jalan Pasar Barat | 352.8 | 19.5 | tidak |
| n_59a5d006eeb7 | n_e93f91fa333e | Jalan Pasar Barat | 182.3 | 47.0 | tidak |
| n_59bdafb888a9 | n_3c9df0373bab | — | 183.5 | 81.3 | tidak |
| n_59bdafb888a9 | n_4000a407b832 | Jalan Karanganyar | 97.3 | 47.0 | tidak |
| n_59bdafb888a9 | n_ab5bd5ac19d4 | Gang Abuya | 352.8 | 134.7 | tidak |
| n_59bdafb888a9 | n_af1b7ac1220b | Jalan Karanganyar | 276.8 | 50.7 | tidak |
| n_59d3dfb15f7f | n_237a1f762c67 | Jalan Braga | 1.2 | 144.6 | tidak |
| n_59d3dfb15f7f | n_41eaad2c41db | Jalan Viaduct | 275.1 | 176.3 | tidak |
| n_59d3dfb15f7f | n_57e476f9bafe | Jalan Braga | 181.0 | 79.7 | tidak |
| n_5a3aa1980ee0 | n_4677ac462707 | Jalan Dalem Kaum | 96.7 | 71.5 | tidak |
| n_5a3aa1980ee0 | n_6e8c2ec8d015 | Jalan Dalem Kaum | 276.7 | 30.7 | tidak |
| n_5a3aa1980ee0 | n_b9abf943ddde | — | 183.5 | 83.2 | tidak |
| n_5a433d5404d2 | n_26bbc027600f | Jalan Suniaraja | 266.1 | 17.7 | tidak |
| n_5a433d5404d2 | n_a4486351afab | Jalan Suniaraja | 84.7 | 44.3 | tidak |
| n_5a433d5404d2 | n_e9bae178ebe1 | Jalan Stasiun Selatan | 1.7 | 67.3 | tidak |
| n_5b609f67b1d1 | n_09e5f7aca68f | Jalan Naripan | 101.5 | 127.0 | tidak |
| n_5b609f67b1d1 | n_680a74e217cf | Jalan Naripan | 280.9 | 57.9 | tidak |
| n_5b609f67b1d1 | n_7d416caae32d | — | 190.6 | 34.2 | tidak |
| n_5bcdcc107ab2 | n_65aa7a94cf1e | Jalan Perintis Kemerdekaan | 190.5 | 91.6 | tidak |
| n_5c15bf36c02e | n_4944a71bac84 | Jalan Dewi Sartika | 7.0 | 127.2 | tidak |
| n_5c15bf36c02e | n_e7f71fa45c17 | Jalan Kepatihan | 313.4 | 20.5 | tidak |
| n_5c15bf36c02e | n_fb1e0537277d | Jalan Dewi Sartika | 185.7 | 68.9 | tidak |
| n_5c334dd209cd | n_126f3806e9bd | Gang Suniaraja | 351.3 | 148.9 | tidak |
| n_5c334dd209cd | n_64938511c966 | — | 256.0 | 5.6 | tidak |
| n_5c334dd209cd | n_b1fb6b4b4184 | Gang Suniaraja | 152.1 | 48.0 | tidak |
| n_5c487f6b151a | n_cffe56796f65 | Gang Wakaf | 272.6 | 19.6 | tidak |
| n_5c9f54bc74cb | n_543256e11623 | Jalan Pangarang Bawah IV | 289.6 | 46.3 | tidak |
| n_5c9f54bc74cb | n_e48d875a83a1 | Jalan Pangarang | 337.5 | 62.4 | tidak |
| n_5c9f54bc74cb | n_eba752846d28 | Jalan Pangarang | 148.5 | 25.5 | tidak |
| n_5d0518d68dfb | n_17cf8f6aedd5 | Jalan Kejaksaan | 106.9 | 11.1 | tidak |
| n_5d0518d68dfb | n_f42cdcc0818e | Jalan Kejaksaan | 284.3 | 190.4 | tidak |
| n_5d18c032cf55 | n_4300eacd830e | — | 184.9 | 21.2 | tidak |
| n_5d4d2d10b3ff | n_06467d4efe57 | — | 19.2 | 27.7 | tidak |
| n_5df9e76ce4e6 | n_05956ee3f6dc | Jalan Naripan | 281.9 | 14.4 | tidak |
| n_5df9e76ce4e6 | n_6fa1c862e311 | — | 192.5 | 44.7 | tidak |
| n_5df9e76ce4e6 | n_faaaf131caa3 | Jalan Naripan | 100.0 | 12.8 | tidak |
| n_5e2d4abc1c3d | n_48b4194a2985 | — | 167.4 | 65.2 | tidak |
| n_5e2d4abc1c3d | n_49231f48d6d3 | — | 100.0 | 19.7 | tidak |
| n_5e2d4abc1c3d | n_f15418fca279 | — | 6.9 | 32.0 | tidak |
| n_5ed10fea9711 | n_704bd1c235c8 | — | 95.2 | 57.1 | tidak |
| n_5ed10fea9711 | n_704bd1c235c8 | Gang Cikapundung | 95.2 | 23.3 | tidak |
| n_5ed10fea9711 | n_c17781fc1aab | Gang Cikapundung | 276.3 | 38.3 | tidak |
| n_5edc1fcaff7e | n_46c565c62384 | Jalan Naripan | 100.1 | 80.9 | tidak |
| n_5edc1fcaff7e | n_a0e5df86bd25 | Jalan Naripan | 277.4 | 19.5 | tidak |
| n_60121a1d0ae9 | n_3f62dcaa4941 | — | 185.6 | 65.6 | tidak |
| n_60d6bbe4049d | n_5794a4d9a5de | — | 282.0 | 44.1 | tidak |
| n_60fb224ba0ec | n_00abb23e7793 | Jalan Lengkong Kecil | 97.5 | 54.0 | tidak |
| n_60fb224ba0ec | n_64611e825f87 | Jalan Kasim | 11.8 | 149.0 | tidak |
| n_60fb224ba0ec | n_794ed9fc2ae8 | Jalan Lengkong Kecil | 277.4 | 199.2 | tidak |
| n_60fb224ba0ec | n_b5477e5b8e49 | Jalan Nursijan | 180.5 | 9.6 | tidak |
| n_618d6b671d9e | n_37c2276b1017 | Jalan Tamim | 2.1 | 44.3 | tidak |
| n_618d6b671d9e | n_726f4d5ccfb3 | Jalan Haji Pahruroji | 93.2 | 103.7 | tidak |
| n_618d6b671d9e | n_a0aff0bc3043 | Jalan Tamim | 185.3 | 9.1 | tidak |
| n_61df7d104c9e | n_4d3485b93b4e | Jalan Kejaksaan | 278.5 | 68.4 | tidak |
| n_61df7d104c9e | n_a0d5b65b9b49 | Jalan Markoni | 6.0 | 103.9 | tidak |
| n_61df7d104c9e | n_aa8a71e65354 | Jalan Markoni | 188.4 | 45.4 | tidak |
| n_61df7d104c9e | n_d3da89f176c0 | Jalan Kejaksaan | 98.7 | 96.5 | tidak |
| n_62dccaa829e4 | n_1b7f40298cab | — | 98.0 | 103.4 | tidak |
| n_62dccaa829e4 | n_cbf5e22af015 | — | 272.8 | 85.1 | tidak |
| n_63372fc3e2a8 | n_43aabd4a031f | — | 194.5 | 47.9 | tidak |
| n_637dd7315919 | n_0c3874ae9765 | Jalan Simpang | 275.2 | 53.8 | tidak |
| n_637dd7315919 | n_96560a0eae9a | Gang Ereh | 194.2 | 3.3 | tidak |
| n_637dd7315919 | n_fb1e0537277d | Jalan Simpang | 95.3 | 65.2 | tidak |
| n_638353d00246 | n_2d1db28baa12 | — | 101.7 | 24.8 | tidak |
| n_63a154d328be | n_0c66ba30cc87 | Jalan Dalem Kaum | 276.7 | 85.0 | tidak |
| n_63a154d328be | n_547b18259cab | Jalan Dalem Kaum | 96.7 | 6.8 | tidak |
| n_63a154d328be | n_6990fd7cf8ef | Jalan Pasundan | 183.7 | 79.8 | tidak |
| n_63ac8f54e0d7 | n_b584ed661b6f | Gang Cikapundung | 113.3 | 172.5 | tidak |
| n_63d4530e4368 | n_34c59b1e171a | — | 107.8 | 74.7 | tidak |
| n_63d4530e4368 | n_4de1bc72b70c | — | 6.3 | 9.1 | tidak |
| n_64611e825f87 | n_60fb224ba0ec | Jalan Kasim | 191.8 | 149.0 | tidak |
| n_64611e825f87 | n_649972434c0d | Jalan Asia Afrika | 277.5 | 17.0 | tidak |
| n_64611e825f87 | n_f55dcddc2539 | Jalan Asia Afrika | 97.2 | 44.9 | tidak |
| n_646986dc7977 | n_1a7a956f51ea | — | 6.0 | 7.6 | tidak |
| n_646986dc7977 | n_1bcadfbc9217 | — | 79.4 | 33.2 | tidak |
| n_646986dc7977 | n_81872983651f | — | 189.8 | 46.4 | tidak |
| n_64938511c966 | n_035d3ca83fd6 | — | 278.5 | 82.8 | tidak |
| n_64938511c966 | n_5c334dd209cd | — | 76.0 | 5.6 | tidak |
| n_649972434c0d | n_16cdc3fe85f2 | Jalan Asia Afrika | 276.9 | 72.9 | tidak |
| n_649972434c0d | n_1b7f40298cab | Jalan Saad | 1.3 | 104.0 | tidak |
| n_649972434c0d | n_64611e825f87 | Jalan Asia Afrika | 97.5 | 17.0 | tidak |
| n_64a2da5f903a | n_45cc96547103 | — | 34.2 | 5.2 | tidak |
| n_64a2da5f903a | n_f4299f2c6584 | — | 213.6 | 12.8 | tidak |
| n_650427c66848 | n_343f046dfc8f | Jalan Dulatip | 182.6 | 31.9 | tidak |
| n_650427c66848 | n_4e1c397fa2b9 | — | 318.7 | 62.0 | tidak |
| n_650427c66848 | n_ac1c7806d05c | Jalan Dulatip | 4.3 | 25.3 | tidak |
| n_65097c430183 | n_c9d95080ab79 | Gang Sasak Gantung II | 7.6 | 32.6 | tidak |
| n_659bd7c6dc24 | n_47dc93cfd4eb | — | 7.1 | 13.4 | tidak |
| n_659bd7c6dc24 | n_6760b8e55b4e | — | 143.2 | 82.8 | tidak |
| n_659bd7c6dc24 | n_98af47b67ccf | — | 183.3 | 49.1 | tidak |
| n_65aa7a94cf1e | n_41eaad2c41db | Jalan Perintis Kemerdekaan | 185.7 | 7.0 | tidak |
| n_65aa7a94cf1e | n_5bcdcc107ab2 | Jalan Perintis Kemerdekaan | 10.5 | 91.6 | tidak |
| n_65c32334448a | n_e7bb6294081a | Jalan Lengkong Besar | 0.9 | 54.2 | tidak |
| n_65e1ed25cb6b | n_98d4d836d0cf | Jalan Bapa Supi | 11.8 | 18.7 | tidak |
| n_65e1ed25cb6b | n_b7215a095dc9 | Jalan Bapa Supi | 192.7 | 3.9 | tidak |
| n_65e1ed25cb6b | n_df27e04577b5 | Jalan Ardisasmita | 87.1 | 154.7 | tidak |
| n_6614aed69fba | n_32220d0f4373 | — | 3.9 | 58.2 | tidak |
| n_6614aed69fba | n_6614aed69fba | — | 119.0 | 140.7 | tidak |
| n_6614aed69fba | n_6614aed69fba | — | 205.3 | 140.7 | tidak |
| n_66d2f66274b1 | n_81dc7f7b5069 | Jalan Suniaraja | 293.0 | 58.4 | tidak |
| n_66d2f66274b1 | n_a600a31bc496 | Jalan Suniaraja | 89.8 | 46.9 | tidak |
| n_66d2f66274b1 | n_d378761d5516 | Gang Apandi Dalam | 178.1 | 2.0 | tidak |
| n_66dbda1a7f10 | n_11ed0ec75917 | Jalan Pasundan | 4.4 | 58.1 | tidak |
| n_670e2a03ac80 | n_215468d4264f | — | 122.1 | 161.4 | tidak |
| n_670e2a03ac80 | n_e53fabf2357e | Jalan Van De Venter | 54.7 | 49.4 | tidak |
| n_670e2a03ac80 | n_f87fcb587383 | Jalan Van De Venter | 234.7 | 11.2 | tidak |
| n_6718537b3d60 | n_c285d5887582 | — | 273.3 | 72.9 | tidak |
| n_6760b8e55b4e | n_659bd7c6dc24 | — | 323.2 | 82.8 | tidak |
| n_6760b8e55b4e | n_98af47b67ccf | — | 274.8 | 40.9 | tidak |
| n_6760b8e55b4e | n_cee622607e7e | — | 184.6 | 63.0 | tidak |
| n_6761e196cdad | n_1846dc537c88 | Jalan Dalem Kaum | 281.5 | 21.8 | tidak |
| n_6761e196cdad | n_381c6c2be048 | Jalan Dewi Sartika | 197.8 | 20.3 | tidak |
| n_6761e196cdad | n_54b7ed91430e | Jalan Dewi Sartika | 100.8 | 14.5 | tidak |
| n_67db16f33dd5 | n_3bcac6976268 | Jalan Haji Pahruroji | 272.0 | 60.2 | tidak |
| n_67db16f33dd5 | n_a0aff0bc3043 | Jalan Haji Pahruroji | 91.9 | 54.2 | tidak |
| n_67e4312b57cd | n_af83713cec40 | Jalan Belakang Factory | 276.3 | 37.1 | tidak |
| n_67e4312b57cd | n_ca525c9936b7 | — | 195.4 | 8.7 | tidak |
| n_67e4312b57cd | n_cee622607e7e | Jalan Belakang Factory | 96.2 | 4.5 | tidak |
| n_680a74e217cf | n_5b609f67b1d1 | Jalan Naripan | 100.9 | 57.9 | tidak |
| n_680a74e217cf | n_6c28e9c0d982 | Jalan Tamblong | 7.3 | 27.1 | tidak |
| n_680a74e217cf | n_97d5f70e4578 | Jalan Tamblong | 187.3 | 47.0 | tidak |
| n_680a74e217cf | n_d7bc72a8583d | Jalan Naripan | 280.1 | 39.4 | tidak |
| n_683f0670c7d4 | n_05956ee3f6dc | Jalan Naripan | 100.2 | 9.2 | tidak |
| n_683f0670c7d4 | n_1c4a5fc7cb7f | — | 188.5 | 9.9 | tidak |
| n_683f0670c7d4 | n_46c565c62384 | Jalan Naripan | 280.8 | 8.1 | tidak |
| n_6856344b2f67 | n_2377cbef30c1 | — | 275.9 | 66.6 | tidak |
| n_6856344b2f67 | n_a0aff0bc3043 | Jalan Tamim | 2.5 | 37.3 | tidak |
| n_6856344b2f67 | n_b2ac779c8309 | Jalan Tamim | 190.4 | 53.2 | tidak |
| n_6903682cf85a | n_3a75a8922125 | — | 288.5 | 8.6 | tidak |
| n_6903682cf85a | n_953522e868cf | Jalan Banceuy | 171.1 | 101.2 | tidak |
| n_6903682cf85a | n_df00d6cc1639 | Jalan Banceuy | 42.9 | 51.2 | tidak |
| n_6975b8741c76 | n_2343ccc81255 | Gang Lebe | 91.8 | 63.8 | tidak |
| n_6975b8741c76 | n_53debf2023ff | Gang Lebe | 278.2 | 36.8 | tidak |
| n_6975b8741c76 | n_a133f47260c5 | — | 6.7 | 65.7 | tidak |
| n_6990fd7cf8ef | n_582733a0d230 | Jalan Pasundan | 183.6 | 37.4 | tidak |
| n_6990fd7cf8ef | n_63a154d328be | Jalan Pasundan | 3.7 | 79.8 | tidak |
| n_6990fd7cf8ef | n_e33bfdc884d1 | — | 94.5 | 21.3 | tidak |
| n_6a6b0a773638 | n_24f945fab589 | — | 93.2 | 6.7 | tidak |
| n_6a6b0a773638 | n_d972c7112234 | — | 265.6 | 59.2 | tidak |
| n_6a8bb3314b08 | n_554432a66c6d | — | 205.1 | 28.3 | tidak |
| n_6ac2ad9092db | n_715062d61cb4 | Jalan Embong | 196.0 | 77.7 | tidak |
| n_6ac2ad9092db | n_f1e26b3b0ac8 | Jalan Naripan | 280.5 | 60.0 | tidak |
| n_6c28e9c0d982 | n_680a74e217cf | Jalan Tamblong | 187.3 | 27.1 | tidak |
| n_6c28e9c0d982 | n_9121740f37e8 | Jalan Tamblong | 7.5 | 46.3 | tidak |
| n_6c28e9c0d982 | n_d7bc72a8583d | — | 244.7 | 56.1 | tidak |
| n_6c4740f405ba | n_df27e04577b5 | Gang Ardisasmita | 292.3 | 35.2 | tidak |
| n_6cec204c4c37 | n_4e8077dc78f5 | — | 268.2 | 43.4 | tidak |
| n_6d7d2b554439 | n_cedf7ec55b6c | — | 279.2 | 7.0 | tidak |
| n_6d7d2b554439 | n_f0877701234f | — | 3.5 | 101.8 | tidak |
| n_6e1edb39e8b3 | n_757677879166 | Jalan Veteran | 117.6 | 66.0 | tidak |
| n_6e1edb39e8b3 | n_9e68a83b8077 | Jalan Veteran | 299.5 | 129.1 | tidak |
| n_6e1edb39e8b3 | n_f87fcb587383 | Jalan Van De Venter | 55.2 | 56.0 | tidak |
| n_6e539edda9b4 | n_06467d4efe57 | — | 200.3 | 23.0 | tidak |
| n_6e539edda9b4 | n_a8b326cb2b91 | Gang Cikawao Dalam | 111.2 | 59.4 | tidak |
| n_6e539edda9b4 | n_adcc5dc4e14b | Gang Cikawao Dalam | 282.8 | 114.9 | tidak |
| n_6e8c2ec8d015 | n_072179048194 | — | 189.8 | 41.4 | tidak |
| n_6e8c2ec8d015 | n_404667876830 | Jalan Dalem Kaum | 276.7 | 8.3 | tidak |
| n_6e8c2ec8d015 | n_5a3aa1980ee0 | Jalan Dalem Kaum | 96.7 | 30.7 | tidak |
| n_6edc0fd96e4d | n_103327d7d8c6 | — | 7.9 | 1.9 | tidak |
| n_6edc0fd96e4d | n_c624cc7fa7e8 | — | 217.8 | 7.1 | tidak |
| n_6f380da9d6e5 | n_4cb31958daf4 | Gang Marhayi | 277.7 | 131.0 | tidak |
| n_6f597d0e9559 | n_072179048194 | — | 33.4 | 46.9 | tidak |
| n_6f597d0e9559 | n_b9abf943ddde | Jalan Pangarang Dalam II | 96.1 | 54.7 | tidak |
| n_6f597d0e9559 | n_e48d875a83a1 | Jalan Pangarang Dalam II | 268.0 | 31.0 | tidak |
| n_6f70ffad133d | n_31e1ef29de06 | Gang Suniaraja | 29.0 | 65.6 | tidak |
| n_6f70ffad133d | n_93b74013c96f | Jalan Alkateri | 196.6 | 80.9 | tidak |
| n_6f70ffad133d | n_9adb4a581f1a | Jalan ABC | 288.2 | 70.4 | tidak |
| n_6f70ffad133d | n_b1c7e97e4e2b | Jalan ABC | 104.5 | 143.3 | tidak |
| n_6fa1c862e311 | n_05956ee3f6dc | — | 354.6 | 63.3 | tidak |
| n_6fa1c862e311 | n_5df9e76ce4e6 | — | 12.5 | 44.7 | tidak |
| n_70065566c7d1 | n_9fe737bc0beb | Jalan Lengkong Kecil | 277.5 | 63.4 | tidak |
| n_70147c73f495 | n_020cb7586196 | — | 146.0 | 82.0 | tidak |
| n_70147c73f495 | n_128315dacd43 | — | 278.3 | 56.2 | tidak |
| n_70147c73f495 | n_4b580076ac4c | — | 98.3 | 9.7 | tidak |
| n_704500ff53a9 | n_4227b4990df2 | — | 245.3 | 77.4 | tidak |
| n_704500ff53a9 | n_f427da47ad58 | — | 12.8 | 45.5 | tidak |
| n_704500ff53a9 | n_f427da47ad58 | — | 12.8 | 191.7 | tidak |
| n_704bd1c235c8 | n_37911b1acdb4 | Gang Cikapundung | 97.0 | 9.2 | tidak |
| n_704bd1c235c8 | n_5ed10fea9711 | — | 275.2 | 57.1 | tidak |
| n_704bd1c235c8 | n_5ed10fea9711 | Gang Cikapundung | 275.2 | 23.3 | tidak |
| n_709a875abcb4 | n_34c59b1e171a | — | 3.8 | 31.0 | tidak |
| n_70e14e08e343 | n_31fb17cd9374 | — | 70.6 | 27.8 | tidak |
| n_714ef81e1070 | n_b9064bc64a0f | — | 60.3 | 67.9 | tidak |
| n_715062d61cb4 | n_6ac2ad9092db | Jalan Embong | 16.0 | 77.7 | tidak |
| n_715062d61cb4 | n_8b305d758a02 | — | 279.0 | 55.5 | tidak |
| n_715062d61cb4 | n_d0abb2f91108 | Jalan Embong | 197.2 | 81.1 | tidak |
| n_718d02e5f3c0 | n_00ecdf5d6b70 | — | 283.5 | 6.1 | tidak |
| n_718d02e5f3c0 | n_128315dacd43 | Jalan Lengkong Besar | 184.8 | 30.4 | tidak |
| n_718d02e5f3c0 | n_794ed9fc2ae8 | Jalan Lengkong Besar | 5.5 | 48.3 | tidak |
| n_71b7f0c6de36 | n_0cc4684e28cc | Jalan Sasak Gantung | 94.5 | 44.1 | tidak |
| n_71b7f0c6de36 | n_11ed0ec75917 | Jalan Pasundan | 181.8 | 133.4 | tidak |
| n_71b7f0c6de36 | n_98e22af2e322 | Jalan Sasak Gantung | 276.6 | 59.7 | tidak |
| n_71b7f0c6de36 | n_ea365fcaed26 | Jalan Pasundan | 2.4 | 83.9 | tidak |
| n_721268ea2a49 | n_2fdbfd208139 | Jalan Kebon Jati | 88.0 | 413.8 | tidak |
| n_726f4d5ccfb3 | n_121447a672ae | Jalan Otto Iskandardinata | 3.7 | 18.2 | tidak |
| n_726f4d5ccfb3 | n_618d6b671d9e | Jalan Haji Pahruroji | 273.2 | 103.7 | tidak |
| n_726f4d5ccfb3 | n_a670fb914434 | Jalan Otto Iskandardinata | 184.5 | 106.2 | tidak |
| n_7286aeb1b4eb | n_52139c89badc | Jalan Ciguriang | 10.7 | 66.0 | tidak |
| n_72b28a17b364 | n_23b288f2ec0c | — | 59.7 | 35.6 | tidak |
| n_72b28a17b364 | n_78856132fcda | Jalan Asia Afrika | 276.1 | 7.3 | tidak |
| n_72b28a17b364 | n_ba941315e691 | Jalan Asia Afrika | 96.4 | 23.8 | tidak |
| n_7414aa33ad83 | n_c9fe4e5933ca | Jalan Balonggede | 2.8 | 185.0 | tidak |
| n_74f2e666219e | n_0ba589536b90 | — | 181.2 | 38.8 | tidak |
| n_753aa61b2c4a | n_4d3d07c0f281 | Gang Awi Wulung | 291.7 | 19.3 | tidak |
| n_753aa61b2c4a | n_a133f47260c5 | — | 195.8 | 42.1 | tidak |
| n_753aa61b2c4a | n_e209e6c56de3 | Gang Awi Wulung | 105.6 | 29.1 | tidak |
| n_757677879166 | n_17cf8f6aedd5 | Jalan Saad | 195.5 | 36.3 | tidak |
| n_757677879166 | n_493432ce9082 | Jalan Veteran | 115.1 | 168.1 | tidak |
| n_757677879166 | n_6e1edb39e8b3 | Jalan Veteran | 297.6 | 66.0 | tidak |
| n_7631cb27fc9b | n_4981ec5d96a0 | — | 125.0 | 71.0 | tidak |
| n_767d18affd14 | n_eb8377ba2c19 | — | 212.8 | 20.8 | tidak |
| n_767d18affd14 | n_f4299f2c6584 | — | 41.0 | 10.2 | tidak |
| n_76ef5f003645 | n_05f368ba9e32 | Jalan Braga | 344.8 | 18.1 | tidak |
| n_76ef5f003645 | n_2de895a04e89 | Jalan Braga | 165.1 | 24.7 | tidak |
| n_76ef5f003645 | n_9c27fc530e00 | Gang Cikapundung | 255.4 | 5.9 | tidak |
| n_77aa838ee730 | n_fb1637824fb5 | Jalan Rakata | 283.8 | 496.0 | tidak |
| n_77e69b681346 | n_ac133cccbef2 | — | 7.1 | 11.0 | tidak |
| n_77e69b681346 | n_c547a23eee9f | — | 187.9 | 10.1 | tidak |
| n_78856132fcda | n_72b28a17b364 | Jalan Asia Afrika | 96.1 | 7.3 | tidak |
| n_78856132fcda | n_bd9622bb9ed5 | — | 187.0 | 8.3 | tidak |
| n_78856132fcda | n_fe7ac346b985 | Jalan Asia Afrika | 277.2 | 18.2 | tidak |
| n_794ed9fc2ae8 | n_4677ac462707 | Jalan Dalem Kaum | 276.9 | 53.6 | tidak |
| n_794ed9fc2ae8 | n_60fb224ba0ec | Jalan Lengkong Kecil | 97.4 | 199.2 | tidak |
| n_794ed9fc2ae8 | n_718d02e5f3c0 | Jalan Lengkong Besar | 185.5 | 48.3 | tidak |
| n_794ed9fc2ae8 | n_cedf7ec55b6c | Jalan Lengkong Besar | 6.2 | 55.7 | tidak |
| n_7956f8655af1 | n_2e6a62408c73 | Jalan Merdeka | 4.9 | 71.8 | tidak |
| n_7956f8655af1 | n_39ec1ea940c6 | Jalan Merdeka | 185.7 | 15.8 | tidak |
| n_7956f8655af1 | n_e895724799dc | — | 272.3 | 9.5 | tidak |
| n_795955a2da6d | n_b8a6e71c25ab | Jalan Asia Afrika | 278.6 | 5.4 | tidak |
| n_795955a2da6d | n_bb503122775e | — | 8.1 | 11.8 | tidak |
| n_795955a2da6d | n_cee3fa49e05b | Jalan Asia Afrika | 97.6 | 37.0 | tidak |
| n_7991aae98699 | n_4ccdc7776800 | Jalan Dalem Kaum | 96.0 | 9.4 | tidak |
| n_7991aae98699 | n_bfd9b94479a8 | — | 8.0 | 35.5 | tidak |
| n_7991aae98699 | n_c1ab3b9becd1 | Jalan Dalem Kaum | 276.5 | 41.1 | tidak |
| n_79ae8269af94 | n_33d3c347421f | Jalan Asia Afrika | 96.4 | 24.7 | tidak |
| n_79ae8269af94 | n_a81af2b33e85 | Jalan Majapahit | 8.1 | 88.1 | tidak |
| n_79ae8269af94 | n_be8a0ae2b555 | Jalan Asia Afrika | 276.4 | 28.2 | tidak |
| n_7a03f5f5f299 | n_09bb2b1c63c7 | — | 100.8 | 9.8 | tidak |
| n_7a03f5f5f299 | n_3873735aeabc | — | 340.7 | 23.0 | tidak |
| n_7b0d2d836be0 | n_2958285b88f0 | Gang Sasak Gantung VII | 203.6 | 85.2 | tidak |
| n_7b0d2d836be0 | n_b5a911ac4b46 | Jalan Sasak Gantung | 88.7 | 9.9 | tidak |
| n_7b0d2d836be0 | n_bef8f6191d5e | Jalan Sasak Gantung | 270.5 | 6.3 | tidak |
| n_7b342a76379e | n_0cc4684e28cc | — | 205.6 | 74.2 | tidak |
| n_7b342a76379e | n_9f91503d139e | Jalan Cakradireja | 142.5 | 103.8 | tidak |
| n_7b342a76379e | n_ea365fcaed26 | Jalan Cakradireja | 295.8 | 93.6 | tidak |
| n_7c33ae63b15c | n_0312ad6aa200 | Jalan Ciguriang | 5.1 | 14.6 | tidak |
| n_7c33ae63b15c | n_05f551c0ab54 | Jalan Ciguriang | 186.2 | 35.2 | tidak |
| n_7c33ae63b15c | n_4792318d7526 | Jalan Kautamaan Istri | 55.8 | 7.5 | tidak |
| n_7c33ae63b15c | n_f897c110e188 | Jalan Kautamaan Istri | 274.8 | 70.7 | tidak |
| n_7c46c005ae03 | n_ba0aae41e684 | Jalan Dewi Sartika | 3.3 | 94.8 | tidak |
| n_7c4d3b8dc864 | n_09bb2b1c63c7 | Jalan Tamblong | 7.8 | 46.1 | tidak |
| n_7c4d3b8dc864 | n_120f5df2fda3 | Jalan Asia Afrika | 96.9 | 43.5 | tidak |
| n_7c4d3b8dc864 | n_462d90d31b56 | Jalan Lengkong Besar | 187.4 | 42.3 | tidak |
| n_7c4d3b8dc864 | n_e4b3026fe877 | Jalan Asia Afrika | 277.1 | 21.5 | tidak |
| n_7d13ec0956b9 | n_347b296798e8 | Jalan Kautamaan Istri | 278.3 | 56.8 | tidak |
| n_7d13ec0956b9 | n_893e3fc7a0de | — | 185.7 | 43.6 | tidak |
| n_7d13ec0956b9 | n_f117c8e79eec | Jalan Kautamaan Istri | 98.8 | 42.4 | tidak |
| n_7d3c0818a821 | n_2fdbfd208139 | Jalan Suniaraja | 262.8 | 14.5 | tidak |
| n_7d3c0818a821 | n_bc96bd0829d6 | — | 13.5 | 108.0 | tidak |
| n_7d3c0818a821 | n_fec89235493a | Jalan Suniaraja | 83.9 | 11.3 | tidak |
| n_7d416caae32d | n_5b609f67b1d1 | — | 10.6 | 34.2 | tidak |
| n_7d57eb0ed611 | n_3a3cb97c9deb | Jalan Dulatip | 188.2 | 78.1 | tidak |
| n_7d57eb0ed611 | n_b2ac779c8309 | Jalan Jendral Sudirman | 96.6 | 101.1 | tidak |
| n_7d57eb0ed611 | n_f97bb8155303 | Jalan Jendral Sudirman | 278.1 | 10.0 | tidak |
| n_7e14e2b43452 | n_df00d6cc1639 | — | 277.8 | 40.7 | tidak |
| n_7eeb2e4d0f72 | n_3701fa46953f | — | 174.4 | 60.9 | tidak |
| n_7f933464411a | n_a13259e3ec87 | — | 91.1 | 121.7 | tidak |
| n_7f933464411a | n_d2b6e0dc253e | Jalan Dewi Sartika | 185.6 | 78.1 | tidak |
| n_7f933464411a | n_fb1e0537277d | Jalan Dewi Sartika | 12.2 | 19.7 | tidak |
| n_7fe3dae5918b | n_120f5df2fda3 | Jalan Asia Afrika | 276.4 | 10.2 | tidak |
| n_7fe3dae5918b | n_1a7a956f51ea | — | 187.2 | 10.3 | tidak |
| n_7fe3dae5918b | n_b0c7120746d0 | Jalan Asia Afrika | 96.4 | 22.9 | tidak |
| n_81872983651f | n_646986dc7977 | — | 9.8 | 46.4 | tidak |
| n_81dc7f7b5069 | n_19c57f70bd15 | — | 189.1 | 61.3 | tidak |
| n_81dc7f7b5069 | n_66d2f66274b1 | Jalan Suniaraja | 113.0 | 58.4 | tidak |
| n_81dc7f7b5069 | n_c8bbdb848f1b | Jalan Suniaraja | 320.0 | 45.4 | tidak |
| n_8366e2b0f5f6 | n_d4dcd5a34d89 | Jalan Paledang | 275.7 | 243.8 | tidak |
| n_83f95e6ad7f2 | n_0739e24ee5cd | — | 90.7 | 25.5 | tidak |
| n_83f95e6ad7f2 | n_d5aba8966f74 | — | 220.0 | 23.4 | tidak |
| n_84377f6d6d9f | n_547b18259cab | Jalan Dalem Kaum | 276.4 | 24.0 | tidak |
| n_84377f6d6d9f | n_ba39394ba6e0 | Jalan Dalem Kaum | 96.7 | 121.6 | tidak |
| n_846263860fcf | n_93f2e547444d | Jalan Merdeka | 183.1 | 15.6 | tidak |
| n_846263860fcf | n_c55274907434 | Jalan Merdeka | 5.4 | 71.5 | tidak |
| n_8533ab81cb1f | n_cfee106ed9cc | Jalan Natuna | 284.1 | 385.3 | tidak |
| n_857b42d8cfe7 | n_0e32f8200fe5 | — | 205.3 | 14.3 | tidak |
| n_857b42d8cfe7 | n_469603d604df | — | 347.2 | 19.7 | tidak |
| n_857b42d8cfe7 | n_554432a66c6d | — | 119.4 | 37.8 | tidak |
| n_85982270d1c9 | n_3528f8b7b2ea | — | 0.4 | 11.3 | tidak |
| n_85982270d1c9 | n_d0abb2f91108 | Jalan Asia Afrika | 97.3 | 48.9 | tidak |
| n_85982270d1c9 | n_f55dcddc2539 | Jalan Asia Afrika | 277.7 | 17.6 | tidak |
| n_86933aaa14bd | n_f8a34e6ae3ac | — | 254.3 | 28.4 | tidak |
| n_869bf76b0990 | n_a64d0362fde7 | — | 328.1 | 115.6 | tidak |
| n_869bf76b0990 | n_d3da89f176c0 | Jalan Tamblong | 187.1 | 41.9 | tidak |
| n_87b0f238d5de | n_9e68a83b8077 | Jalan Tamblong | 46.1 | 54.2 | tidak |
| n_87b0f238d5de | n_eb97d2f5c68f | Jalan Tamblong | 187.6 | 42.5 | tidak |
| n_88a074fee2b0 | n_0c99efe1a9f9 | — | 218.1 | 23.9 | tidak |
| n_88a074fee2b0 | n_10dd6cb973eb | — | 97.9 | 17.1 | tidak |
| n_88c9bc9cba34 | n_54ddedd1d77b | Jalan Otto Iskandardinata | 3.1 | 64.8 | tidak |
| n_88c9bc9cba34 | n_9dc743b1570c | — | 274.1 | 124.5 | tidak |
| n_88c9bc9cba34 | n_f897c110e188 | Jalan Otto Iskandardinata | 183.4 | 112.7 | tidak |
| n_8933d1e2e8cc | n_9fe737bc0beb | — | 195.0 | 7.8 | tidak |
| n_8933d1e2e8cc | n_cae9a6ba0396 | — | 7.1 | 25.1 | tidak |
| n_893d0407d5eb | n_dc8f09d777de | — | 7.1 | 8.7 | tidak |
| n_893e3fc7a0de | n_7d13ec0956b9 | — | 5.7 | 43.6 | tidak |
| n_8970b2888bcf | n_4981ec5d96a0 | — | 95.4 | 60.8 | tidak |
| n_8970b2888bcf | n_4d8f018f8059 | — | 286.3 | 85.6 | tidak |
| n_897fe9db838b | n_2fdbfd208139 | Jalan Dulatip | 357.3 | 131.0 | tidak |
| n_897fe9db838b | n_97e2bb49e9ec | Jalan Dulatip | 180.3 | 60.0 | tidak |
| n_897fe9db838b | n_c6dafc8179ba | Jalan Belakang Pasar | 273.1 | 105.2 | tidak |
| n_897fe9db838b | n_e93f91fa333e | Jalan Belakang Pasar | 92.4 | 100.4 | tidak |
| n_89d1ed96a45c | n_33514e2ff448 | — | 297.9 | 42.5 | tidak |
| n_89d1ed96a45c | n_48695ab9537c | Jalan Nursijan | 190.7 | 20.8 | tidak |
| n_89d1ed96a45c | n_b5477e5b8e49 | Jalan Nursijan | 21.6 | 91.5 | tidak |
| n_89e12ded4b8e | n_59a5d006eeb7 | Jalan Pasar Utara | 275.3 | 131.5 | tidak |
| n_89e12ded4b8e | n_95d3834f6ab0 | Jalan Otto Iskandardinata | 184.9 | 134.3 | tidak |
| n_89e12ded4b8e | n_f109f70939f8 | Jalan Otto Iskandardinata | 11.7 | 25.8 | tidak |
| n_8a1c6a32603c | n_155a09f94f49 | Jalan Morce | 182.0 | 111.0 | tidak |
| n_8a1c6a32603c | n_bfa36b526e10 | — | 317.7 | 37.1 | tidak |
| n_8a1c6a32603c | n_ed6c94059a0b | Jalan Morce | 358.3 | 109.8 | tidak |
| n_8b305d758a02 | n_3528f8b7b2ea | — | 194.6 | 74.6 | tidak |
| n_8b305d758a02 | n_715062d61cb4 | — | 99.0 | 55.5 | tidak |
| n_8bb3ebaee830 | n_37911b1acdb4 | — | 187.9 | 79.7 | tidak |
| n_8bb3ebaee830 | n_fa12f8e3c3b8 | — | 305.7 | 61.8 | tidak |
| n_8bc11adb9ace | n_3c903bfcbab4 | Jalan Suniaraja | 93.0 | 21.0 | tidak |
| n_8bc11adb9ace | n_acc813edad5e | Jalan Suniaraja | 271.3 | 16.2 | tidak |
| n_8c154d532e01 | n_3085009c709d | — | 98.2 | 37.7 | tidak |
| n_8d18d36a2b1d | n_4df2bf23ff55 | Jalan Pasundan | 284.0 | 58.4 | tidak |
| n_8d18d36a2b1d | n_ea1ab0588a4f | — | 92.6 | 61.1 | tidak |
| n_8d18d36a2b1d | n_ea365fcaed26 | Jalan Pasundan | 181.8 | 76.6 | tidak |
| n_8ec5484f14fe | n_b6bd478815d8 | — | 12.4 | 15.7 | tidak |
| n_8ede16d6dfb9 | n_126f3806e9bd | Jalan Suniaraja | 258.6 | 40.0 | tidak |
| n_8ede16d6dfb9 | n_8f7c938d3b51 | Jalan Suniaraja | 76.6 | 45.9 | tidak |
| n_8ede16d6dfb9 | n_dbe771bc685c | — | 170.6 | 30.4 | tidak |
| n_8ee6e1bf5b94 | n_3efff409961a | — | 183.1 | 37.1 | tidak |
| n_8f7c938d3b51 | n_8ede16d6dfb9 | Jalan Suniaraja | 256.6 | 45.9 | tidak |
| n_8f7c938d3b51 | n_d48afd65c261 | Jalan Suniaraja | 83.2 | 63.0 | tidak |
| n_90b783a3748e | n_06467d4efe57 | — | 293.3 | 60.1 | tidak |
| n_90b783a3748e | n_a8b326cb2b91 | Jalan Cikawao Dalam I | 18.9 | 25.1 | tidak |
| n_90b783a3748e | n_ca8026d161cf | Jalan Cikawao Dalam I | 200.0 | 88.2 | tidak |
| n_90d6ac1f1e63 | n_4d4b640bf85c | Jalan Pangarang Bawah I | 261.6 | 22.2 | tidak |
| n_9121740f37e8 | n_6c28e9c0d982 | Jalan Tamblong | 187.5 | 46.3 | tidak |
| n_9121740f37e8 | n_bdacf75cdc83 | Jalan Tamblong | 4.7 | 73.8 | tidak |
| n_9121740f37e8 | n_c7ae29d7ed5d | Jalan Tamblong Dalam | 101.4 | 200.9 | tidak |
| n_915793dc3211 | n_a7644d766f68 | — | 184.6 | 15.6 | tidak |
| n_915793dc3211 | n_d6556de204d1 | Jalan Tera | 98.1 | 32.1 | tidak |
| n_915793dc3211 | n_e55ee68fd14b | Jalan Tera | 278.1 | 9.7 | tidak |
| n_918e5a81931c | n_940fa24c6cfa | Jalan Nursijan | 0.5 | 28.2 | tidak |
| n_918e5a81931c | n_a2fd3cd87ac8 | Jalan Jati | 248.0 | 79.2 | tidak |
| n_918e5a81931c | n_edc31b02e5e4 | Jalan Jati | 93.8 | 101.6 | tidak |
| n_91e06185ef7d | n_48b4194a2985 | — | 307.8 | 19.2 | tidak |
| n_91e06185ef7d | n_ce1889b8d2dc | — | 99.3 | 18.1 | tidak |
| n_91e06185ef7d | n_d3808438c63a | — | 11.1 | 43.3 | tidak |
| n_9205698ba61c | n_347b296798e8 | Jalan Kautamaan Istri | 97.4 | 23.3 | tidak |
| n_9205698ba61c | n_a7f90b99a80f | Gang Darmawinata | 6.3 | 5.6 | tidak |
| n_9205698ba61c | n_ef7360d8bafe | Jalan Kautamaan Istri | 275.1 | 43.7 | tidak |
| n_92db2d96772f | n_028920be1699 | Jalan Otto Iskandardinata | 191.6 | 20.5 | tidak |
| n_92db2d96772f | n_47024e083b4a | Jalan Otto Iskandardinata | 4.6 | 95.1 | tidak |
| n_92db2d96772f | n_95d3834f6ab0 | Jalan Pasar Selatan | 287.1 | 6.0 | tidak |
| n_92db2d96772f | n_9adb4a581f1a | Jalan ABC | 107.9 | 60.9 | tidak |
| n_93b74013c96f | n_43de68709046 | Jalan Alkateri | 185.0 | 59.0 | tidak |
| n_93b74013c96f | n_6f70ffad133d | Jalan Alkateri | 16.6 | 80.9 | tidak |
| n_93b74013c96f | n_fbdfc0644c16 | Jalan Haji Sarif | 279.7 | 64.7 | tidak |
| n_93f2e547444d | n_2e6a62408c73 | Jalan Merdeka | 184.4 | 15.4 | tidak |
| n_93f2e547444d | n_846263860fcf | Jalan Merdeka | 3.1 | 15.6 | tidak |
| n_93f2e547444d | n_c3d7c3c376e5 | Jalan Tera | 97.1 | 17.6 | tidak |
| n_93f83946a293 | n_b7215a095dc9 | Jalan Bapa Supi | 13.4 | 5.4 | tidak |
| n_93f83946a293 | n_cf0988b84790 | Jalan Bapa Nalim | 105.8 | 139.6 | tidak |
| n_93f83946a293 | n_d4dcd5a34d89 | Jalan Bapa Supi | 191.3 | 53.7 | tidak |
| n_940fa24c6cfa | n_918e5a81931c | Jalan Nursijan | 180.5 | 28.2 | tidak |
| n_940fa24c6cfa | n_bfd30c29786d | — | 280.0 | 81.5 | tidak |
| n_940fa24c6cfa | n_f821471220cd | Jalan Nursijan | 4.4 | 24.2 | tidak |
| n_9533af229941 | n_9533af229941 | — | 12.5 | 93.7 | tidak |
| n_9533af229941 | n_9533af229941 | — | 106.9 | 93.7 | tidak |
| n_9533af229941 | n_b0c7120746d0 | — | 190.2 | 73.0 | tidak |
| n_953522e868cf | n_37107a737ea0 | Jalan Banceuy | 165.2 | 46.6 | tidak |
| n_953522e868cf | n_6903682cf85a | Jalan Banceuy | 351.1 | 101.2 | tidak |
| n_953522e868cf | n_b1fb6b4b4184 | Jalan Pecinan Lama | 268.2 | 76.0 | tidak |
| n_953522e868cf | n_fa12f8e3c3b8 | Gang Banceuy | 76.4 | 59.3 | tidak |
| n_95c4990939af | n_17c8def345b5 | Jalan Tamim | 193.2 | 58.6 | tidak |
| n_95c4990939af | n_95d3834f6ab0 | Jalan Pasar Selatan | 107.5 | 88.1 | tidak |
| n_95c4990939af | n_c62e81493002 | Jalan Pasar Selatan | 294.8 | 47.1 | tidak |
| n_95d3834f6ab0 | n_028920be1699 | Jalan Otto Iskandardinata | 175.6 | 22.0 | tidak |
| n_95d3834f6ab0 | n_89e12ded4b8e | Jalan Otto Iskandardinata | 4.9 | 134.3 | tidak |
| n_95d3834f6ab0 | n_92db2d96772f | Jalan Pasar Selatan | 107.1 | 6.0 | tidak |
| n_95d3834f6ab0 | n_95c4990939af | Jalan Pasar Selatan | 287.4 | 88.1 | tidak |
| n_96560a0eae9a | n_637dd7315919 | Gang Ereh | 14.2 | 3.3 | tidak |
| n_96560a0eae9a | n_995b0484509e | Gang Ereh | 192.8 | 62.0 | tidak |
| n_97d5f70e4578 | n_0bbb13aadc97 | Jalan Tamblong | 186.3 | 34.3 | tidak |
| n_97d5f70e4578 | n_3fbacc92ba75 | — | 279.3 | 9.9 | tidak |
| n_97d5f70e4578 | n_680a74e217cf | Jalan Tamblong | 7.3 | 47.0 | tidak |
| n_97e2bb49e9ec | n_4ac8145b3ec7 | Jalan Rd Kartabrata | 272.0 | 109.2 | tidak |
| n_97e2bb49e9ec | n_4e8077dc78f5 | Jalan Dulatip | 180.4 | 6.2 | tidak |
| n_97e2bb49e9ec | n_897fe9db838b | Jalan Dulatip | 0.3 | 60.0 | tidak |
| n_97f61b589d04 | n_e7bb6294081a | Jalan Cikawao | 324.8 | 50.9 | tidak |
| n_988007eb2996 | n_4c9d719a5fb0 | Jalan Karanganyar | 275.8 | 411.1 | tidak |
| n_988007eb2996 | n_af1b7ac1220b | Jalan Karanganyar | 98.4 | 12.7 | tidak |
| n_98af47b67ccf | n_659bd7c6dc24 | — | 3.3 | 49.1 | tidak |
| n_98af47b67ccf | n_6760b8e55b4e | — | 94.8 | 40.9 | tidak |
| n_98af47b67ccf | n_af83713cec40 | — | 185.2 | 61.9 | tidak |
| n_98d4d836d0cf | n_65e1ed25cb6b | Jalan Bapa Supi | 191.8 | 18.7 | tidak |
| n_98d4d836d0cf | n_dd3005ab5b4a | — | 283.2 | 38.1 | tidak |
| n_98d4d836d0cf | n_ffe043200a0a | Jalan Bapa Supi | 11.8 | 29.6 | tidak |
| n_98e22af2e322 | n_71b7f0c6de36 | Jalan Sasak Gantung | 96.6 | 59.7 | tidak |
| n_98e22af2e322 | n_d770e5332aaf | Jalan Sasak Gantung | 277.5 | 48.6 | tidak |
| n_98e22af2e322 | n_f8f829a0de5b | — | 187.3 | 40.3 | tidak |
| n_995b0484509e | n_31aeae3927fe | — | 269.2 | 31.6 | tidak |
| n_995b0484509e | n_96560a0eae9a | Gang Ereh | 12.8 | 62.0 | tidak |
| n_995b0484509e | n_d2b6e0dc253e | Gang Ereh | 120.8 | 111.2 | tidak |
| n_9ab533ab814d | n_0ba589536b90 | Jalan Paledang | 274.9 | 87.8 | tidak |
| n_9ab533ab814d | n_d4dcd5a34d89 | Jalan Paledang | 94.7 | 103.4 | tidak |
| n_9ab533ab814d | n_e40fff08a4cc | Jalan Nursijan | 185.5 | 10.1 | tidak |
| n_9ab533ab814d | n_f1be9e3fb112 | Jalan Nursijan | 4.1 | 43.0 | tidak |
| n_9adb4a581f1a | n_6f70ffad133d | Jalan ABC | 108.2 | 70.4 | tidak |
| n_9adb4a581f1a | n_92db2d96772f | Jalan ABC | 287.9 | 60.9 | tidak |
| n_9bad7a5546a5 | n_ba0aae41e684 | — | 97.4 | 22.8 | tidak |
| n_9bb032bfd97a | n_2e06dd84a83a | Jalan Braga | 164.7 | 73.4 | tidak |
| n_9bb032bfd97a | n_46569bc2405c | Jalan Lembong | 46.4 | 32.4 | tidak |
| n_9bb032bfd97a | n_a600a31bc496 | Jalan Braga | 298.7 | 20.7 | tidak |
| n_9be0f27710e2 | n_3bda517b927f | Jalan Sasak Gantung | 88.4 | 41.9 | tidak |
| n_9be0f27710e2 | n_e42046934e62 | Jalan Sasak Gantung | 277.4 | 28.4 | tidak |
| n_9be0f27710e2 | n_ef08b38968d6 | Gang Sasak Gantung I | 173.7 | 3.4 | tidak |
| n_9c27fc530e00 | n_76ef5f003645 | Gang Cikapundung | 75.4 | 5.9 | tidak |
| n_9c27fc530e00 | n_b584ed661b6f | Gang Cikapundung | 256.2 | 23.8 | tidak |
| n_9c9e2e5171cb | n_1b17ed6c40e4 | — | 171.5 | 38.3 | tidak |
| n_9c9e2e5171cb | n_33d3c347421f | — | 354.3 | 15.4 | tidak |
| n_9d0d681b7fee | n_1962dc40f15b | Jalan Perintis Kemerdekaan | 352.1 | 19.9 | tidak |
| n_9d0d681b7fee | n_39f9f890269e | Jalan Perintis Kemerdekaan | 124.7 | 25.6 | tidak |
| n_9d8b2e94ae9f | n_b9064bc64a0f | Gang Sasak Gantung III | 184.5 | 79.6 | tidak |
| n_9d8b2e94ae9f | n_baaebeceea03 | Jalan Sasak Gantung | 274.4 | 61.0 | tidak |
| n_9d8b2e94ae9f | n_e42046934e62 | Jalan Sasak Gantung | 96.3 | 41.4 | tidak |
| n_9dc743b1570c | n_0508362b3f70 | Jalan Kebon Manggu | 189.0 | 34.1 | tidak |
| n_9dc743b1570c | n_88c9bc9cba34 | — | 94.1 | 124.5 | tidak |
| n_9dc743b1570c | n_d92fc8b7256e | Jalan Kebon Manggu | 5.9 | 79.5 | tidak |
| n_9e68a83b8077 | n_6e1edb39e8b3 | Jalan Veteran | 119.5 | 129.1 | tidak |
| n_9e68a83b8077 | n_87b0f238d5de | Jalan Tamblong | 226.1 | 54.2 | tidak |
| n_9e68a83b8077 | n_add52d27f796 | Jalan Lembong | 301.7 | 54.3 | tidak |
| n_9e68a83b8077 | n_f2946ea912c6 | Jalan Sumatra | 63.0 | 76.9 | tidak |
| n_9ee3adc65a2d | n_b5379da7ce4d | — | 186.3 | 16.4 | tidak |
| n_9f91503d139e | n_0cc4684e28cc | Jalan Sasak Gantung | 274.8 | 73.5 | tidak |
| n_9f91503d139e | n_513081b8730e | Jalan Sasak Gantung | 93.3 | 37.9 | tidak |
| n_9f91503d139e | n_7b342a76379e | Jalan Cakradireja | 322.5 | 103.8 | tidak |
| n_9fa4dda19b7c | n_29272c854acc | Jalan Cibadak | 96.8 | 72.7 | tidak |
| n_9fa4dda19b7c | n_4000a407b832 | Jalan Kote | 185.5 | 117.1 | tidak |
| n_9fa4dda19b7c | n_ab5bd5ac19d4 | Jalan Cibadak | 276.6 | 73.4 | tidak |
| n_9fa4dda19b7c | n_c57a28266702 | Jalan Kote | 3.6 | 68.3 | tidak |
| n_9fa95a4b0ab4 | n_05cccd06b81a | — | 120.3 | 64.3 | tidak |
| n_9fa95a4b0ab4 | n_c9fe4e5933ca | Jalan Kautamaan Istri | 95.7 | 64.5 | tidak |
| n_9fa95a4b0ab4 | n_f117c8e79eec | Jalan Kautamaan Istri | 279.8 | 54.0 | tidak |
| n_9fe737bc0beb | n_38abcfd28c4b | Jalan Lengkong Kecil | 277.5 | 44.7 | tidak |
| n_9fe737bc0beb | n_70065566c7d1 | Jalan Lengkong Kecil | 97.5 | 63.4 | tidak |
| n_9fe737bc0beb | n_8933d1e2e8cc | — | 15.0 | 7.8 | tidak |
| n_9ffe2760d7ef | n_17375da8c8cb | Jalan Lengkong Besar | 7.2 | 5.4 | tidak |
| n_9ffe2760d7ef | n_472378187dd4 | — | 274.4 | 73.7 | tidak |
| n_9ffe2760d7ef | n_dc226c2ca361 | Jalan Lengkong Besar | 163.3 | 63.5 | tidak |
| n_a02700074724 | n_2e06dd84a83a | — | 76.5 | 22.7 | tidak |
| n_a02700074724 | n_362606a856ed | — | 258.8 | 8.3 | tidak |
| n_a0aff0bc3043 | n_618d6b671d9e | Jalan Tamim | 5.3 | 9.1 | tidak |
| n_a0aff0bc3043 | n_67db16f33dd5 | Jalan Haji Pahruroji | 271.9 | 54.2 | tidak |
| n_a0aff0bc3043 | n_6856344b2f67 | Jalan Tamim | 182.5 | 37.3 | tidak |
| n_a0d5b65b9b49 | n_41834b8d3a4c | Jalan Markoni | 359.8 | 28.7 | tidak |
| n_a0d5b65b9b49 | n_61df7d104c9e | Jalan Markoni | 186.0 | 103.9 | tidak |
| n_a0d5b65b9b49 | n_d27fb1a7b025 | — | 265.6 | 4.5 | tidak |
| n_a0e5df86bd25 | n_17a1911d5ca8 | Jalan Braga | 343.4 | 132.2 | tidak |
| n_a0e5df86bd25 | n_5edc1fcaff7e | Jalan Naripan | 97.4 | 19.5 | tidak |
| n_a0e5df86bd25 | n_a4059c41c616 | Jalan Braga | 181.4 | 64.2 | tidak |
| n_a0e5df86bd25 | n_fa018b3af72f | Jalan ABC | 269.4 | 108.6 | tidak |
| n_a1233182aa07 | n_128315dacd43 | — | 98.4 | 8.8 | tidak |
| n_a1233182aa07 | n_257ad3ce20b7 | — | 276.3 | 55.1 | tidak |
| n_a13259e3ec87 | n_7f933464411a | — | 271.1 | 121.7 | tidak |
| n_a13259e3ec87 | n_d0b01dc865f3 | Jalan Balonggede | 184.8 | 13.6 | tidak |
| n_a13259e3ec87 | n_f9895e229e73 | Jalan Balonggede | 53.9 | 120.2 | tidak |
| n_a133f47260c5 | n_6975b8741c76 | — | 186.7 | 65.7 | tidak |
| n_a133f47260c5 | n_753aa61b2c4a | — | 15.8 | 42.1 | tidak |
| n_a133f47260c5 | n_e209e6c56de3 | — | 50.4 | 73.9 | tidak |
| n_a2fd3cd87ac8 | n_37943582a5e2 | Jalan Lengkong Besar | 319.8 | 98.7 | tidak |
| n_a2fd3cd87ac8 | n_3bda517b927f | Jalan Lengkong Besar | 140.1 | 7.1 | tidak |
| n_a2fd3cd87ac8 | n_918e5a81931c | Jalan Jati | 68.0 | 79.2 | tidak |
| n_a3744af2c7fd | n_34815f0ebb6a | Jalan Kepatihan | 201.4 | 64.2 | tidak |
| n_a3744af2c7fd | n_381c6c2be048 | Jalan Dewi Sartika | 3.9 | 37.2 | tidak |
| n_a3744af2c7fd | n_b64160662b8d | — | 277.7 | 7.9 | tidak |
| n_a4059c41c616 | n_a0e5df86bd25 | Jalan Braga | 1.4 | 64.2 | tidak |
| n_a4059c41c616 | n_ab462457b55c | Jalan Braga | 182.0 | 36.7 | tidak |
| n_a4059c41c616 | n_c26e4ac0e2ca | — | 272.4 | 52.5 | tidak |
| n_a4486351afab | n_3701fa46953f | Jalan Suniaraja | 82.6 | 16.9 | tidak |
| n_a4486351afab | n_5a433d5404d2 | Jalan Suniaraja | 264.7 | 44.3 | tidak |
| n_a4486351afab | n_e3c945926846 | Jalan Pasar Barat | 175.9 | 78.5 | tidak |
| n_a459b236bad8 | n_398cde2ac63b | Jalan Kepatihan | 96.7 | 9.1 | tidak |
| n_a459b236bad8 | n_51e767c8ad48 | — | 5.9 | 4.6 | tidak |
| n_a459b236bad8 | n_dc8f09d777de | Jalan Kepatihan | 277.0 | 19.2 | tidak |
| n_a45f42fc580f | n_4a3ed80d8cbf | — | 17.8 | 3.4 | tidak |
| n_a45f42fc580f | n_fbaec23944eb | — | 185.5 | 6.0 | tidak |
| n_a551d0e70edc | n_1ad5a4b5a065 | Jalan Otto Iskandardinata | 183.2 | 177.3 | tidak |
| n_a551d0e70edc | n_dcffdee10c0a | Gang Awi Wulung | 269.7 | 10.1 | tidak |
| n_a551d0e70edc | n_f897c110e188 | Jalan Otto Iskandardinata | 3.2 | 9.1 | tidak |
| n_a58a42f4304d | n_23baa5088755 | — | 324.3 | 99.6 | tidak |
| n_a58a42f4304d | n_23e3ec548c07 | — | 146.7 | 41.4 | tidak |
| n_a58a42f4304d | n_d9a23b164521 | — | 189.8 | 23.0 | tidak |
| n_a600a31bc496 | n_57e476f9bafe | Jalan Braga | 17.5 | 41.7 | tidak |
| n_a600a31bc496 | n_66d2f66274b1 | Jalan Suniaraja | 269.8 | 46.9 | tidak |
| n_a600a31bc496 | n_9bb032bfd97a | Jalan Braga | 118.7 | 20.7 | tidak |
| n_a64d0362fde7 | n_0e32f8200fe5 | Jalan Lembong | 296.7 | 11.0 | tidak |
| n_a64d0362fde7 | n_39b472e07e2a | Jalan Lembong | 112.7 | 25.2 | tidak |
| n_a64d0362fde7 | n_869bf76b0990 | — | 148.1 | 115.6 | tidak |
| n_a670fb914434 | n_29272c854acc | Jalan Otto Iskandardinata | 183.9 | 141.9 | tidak |
| n_a670fb914434 | n_298c25de3022 | Jalan Asia Afrika | 96.6 | 107.5 | tidak |
| n_a670fb914434 | n_726f4d5ccfb3 | Jalan Otto Iskandardinata | 4.5 | 106.2 | tidak |
| n_a670fb914434 | n_d681e8b3a14f | Jalan Jendral Sudirman | 276.9 | 70.2 | tidak |
| n_a7644d766f68 | n_915793dc3211 | — | 4.6 | 15.6 | tidak |
| n_a7644d766f68 | n_d6556de204d1 | — | 71.5 | 46.5 | tidak |
| n_a771eaa81b66 | n_2257937bc727 | — | 24.3 | 10.6 | tidak |
| n_a771eaa81b66 | n_b4a06f7e2e75 | Jalan Lembong | 116.9 | 12.7 | tidak |
| n_a771eaa81b66 | n_eba4595603ec | Jalan Lembong | 297.8 | 26.6 | tidak |
| n_a7f90b99a80f | n_08421afc3d8e | Gang Darmawinata | 5.4 | 86.8 | tidak |
| n_a7f90b99a80f | n_9205698ba61c | Gang Darmawinata | 186.3 | 5.6 | tidak |
| n_a81af2b33e85 | n_190348ac42dd | Jalan Majapahit | 6.8 | 30.0 | tidak |
| n_a81af2b33e85 | n_57d6f464357f | — | 99.2 | 12.0 | tidak |
| n_a81af2b33e85 | n_79ae8269af94 | Jalan Majapahit | 188.1 | 88.1 | tidak |
| n_a8b326cb2b91 | n_10dc9c4425e8 | Jalan Cikawao Dalam I | 71.2 | 75.6 | tidak |
| n_a8b326cb2b91 | n_6e539edda9b4 | Gang Cikawao Dalam | 291.2 | 59.4 | tidak |
| n_a8b326cb2b91 | n_90b783a3748e | Jalan Cikawao Dalam I | 198.9 | 25.1 | tidak |
| n_a8d9d0fda45b | n_1e603cc0d72c | — | 93.8 | 26.3 | tidak |
| n_a8d9d0fda45b | n_aac05ee4abae | — | 275.5 | 30.9 | tidak |
| n_a8d9d0fda45b | n_ce52cc20b1af | Gang Haji Rais | 169.0 | 44.7 | tidak |
| n_a9cc5a2cdda0 | n_2cf7da963a03 | — | 353.4 | 41.5 | tidak |
| n_aa15a44f84c7 | n_aac05ee4abae | — | 174.8 | 4.1 | tidak |
| n_aa15a44f84c7 | n_c285d5887582 | — | 3.2 | 26.8 | tidak |
| n_aa2870cc1b92 | n_aa8a71e65354 | — | 82.1 | 56.5 | tidak |
| n_aa8a71e65354 | n_61df7d104c9e | Jalan Markoni | 8.4 | 45.4 | tidak |
| n_aa8a71e65354 | n_aa2870cc1b92 | — | 262.1 | 56.5 | tidak |
| n_aa8a71e65354 | n_faaaf131caa3 | Jalan Markoni | 188.4 | 115.2 | tidak |
| n_aac05ee4abae | n_469d35ba4a71 | — | 195.5 | 25.5 | tidak |
| n_aac05ee4abae | n_a8d9d0fda45b | — | 95.5 | 30.9 | tidak |
| n_aac05ee4abae | n_aa15a44f84c7 | — | 354.8 | 4.1 | tidak |
| n_ab462457b55c | n_19b40e4ae2dd | Jalan Braga | 187.1 | 31.8 | tidak |
| n_ab462457b55c | n_19b40e4ae2dd | — | 187.1 | 58.0 | tidak |
| n_ab462457b55c | n_a4059c41c616 | Jalan Braga | 2.0 | 36.7 | tidak |
| n_ab5bd5ac19d4 | n_343f046dfc8f | Jalan Cibadak | 276.7 | 69.2 | tidak |
| n_ab5bd5ac19d4 | n_59bdafb888a9 | Gang Abuya | 172.8 | 134.7 | tidak |
| n_ab5bd5ac19d4 | n_9fa4dda19b7c | Jalan Cibadak | 96.6 | 73.4 | tidak |
| n_ac133cccbef2 | n_77e69b681346 | — | 187.1 | 11.0 | tidak |
| n_ac133cccbef2 | n_c1a8a90afcda | — | 277.2 | 44.0 | tidak |
| n_ac133cccbef2 | n_eec8bcb2e8bd | — | 7.5 | 20.6 | tidak |
| n_ac1c7806d05c | n_3a3cb97c9deb | Jalan Dulatip | 10.0 | 7.0 | tidak |
| n_ac1c7806d05c | n_650427c66848 | Jalan Dulatip | 184.3 | 25.3 | tidak |
| n_ac1c7806d05c | n_fba3fc4afdb0 | — | 96.0 | 69.8 | tidak |
| n_ac5ce3d2bd7d | n_462d90d31b56 | Jalan Lengkong Besar | 6.9 | 33.9 | tidak |
| n_ac5ce3d2bd7d | n_cedf7ec55b6c | Jalan Lengkong Besar | 186.8 | 14.6 | tidak |
| n_ac5ce3d2bd7d | n_f0877701234f | — | 98.6 | 6.1 | tidak |
| n_acc813edad5e | n_2fa2418240a1 | — | 180.7 | 27.5 | tidak |
| n_acc813edad5e | n_8bc11adb9ace | Jalan Suniaraja | 91.3 | 16.2 | tidak |
| n_acc813edad5e | n_d48afd65c261 | Jalan Suniaraja | 271.4 | 46.2 | tidak |
| n_adcc5dc4e14b | n_6e539edda9b4 | Gang Cikawao Dalam | 102.8 | 114.9 | tidak |
| n_add52d27f796 | n_2a9434077e1e | — | 299.0 | 72.6 | tidak |
| n_add52d27f796 | n_2a9434077e1e | Jalan Lembong | 299.0 | 14.4 | tidak |
| n_add52d27f796 | n_9e68a83b8077 | Jalan Lembong | 121.7 | 54.3 | tidak |
| n_ae1908d37a80 | n_1bcadfbc9217 | — | 186.3 | 10.1 | tidak |
| n_ae1908d37a80 | n_b0c7120746d0 | Jalan Asia Afrika | 276.3 | 2.5 | tidak |
| n_ae1908d37a80 | n_cb248f1a3daa | Jalan Asia Afrika | 96.4 | 12.0 | tidak |
| n_ae74fa346c73 | n_ae74fa346c73 | — | 184.7 | 154.2 | tidak |
| n_ae74fa346c73 | n_ae74fa346c73 | — | 268.5 | 154.2 | tidak |
| n_ae74fa346c73 | n_d0b01dc865f3 | — | 88.1 | 27.7 | tidak |
| n_aee0e38f99b1 | n_39ec1ea940c6 | Jalan Merdeka | 10.3 | 28.4 | tidak |
| n_aee0e38f99b1 | n_407c298d44d3 | Jalan Lembong | 293.7 | 43.4 | tidak |
| n_aee0e38f99b1 | n_ed6c94059a0b | Jalan Lembong | 116.9 | 7.3 | tidak |
| n_af1b7ac1220b | n_59bdafb888a9 | Jalan Karanganyar | 96.8 | 50.7 | tidak |
| n_af1b7ac1220b | n_988007eb2996 | Jalan Karanganyar | 278.4 | 12.7 | tidak |
| n_af2e9404baad | n_0312ad6aa200 | Jalan Ciguriang | 188.7 | 87.6 | tidak |
| n_af2e9404baad | n_08421afc3d8e | — | 94.3 | 57.1 | tidak |
| n_af2e9404baad | n_53665d34c520 | Jalan Ciguriang | 15.4 | 75.6 | tidak |
| n_af7e01c43c3c | n_c7ae29d7ed5d | Jalan Saad | 196.4 | 7.7 | tidak |
| n_af7e01c43c3c | n_ce9333ea2895 | Jalan Saad | 15.7 | 31.1 | tidak |
| n_af7e01c43c3c | n_f1e26b3b0ac8 | — | 140.2 | 167.7 | tidak |
| n_af83713cec40 | n_2fd5a7f7315e | Jalan Belakang Factory | 276.6 | 51.0 | tidak |
| n_af83713cec40 | n_67e4312b57cd | Jalan Belakang Factory | 96.3 | 37.1 | tidak |
| n_af83713cec40 | n_98af47b67ccf | — | 5.2 | 61.9 | tidak |
| n_af88df2e287a | n_155a8bccde9e | — | 209.6 | 63.7 | tidak |
| n_af88df2e287a | n_2e2c31f24c71 | — | 344.7 | 78.8 | tidak |
| n_af88df2e287a | n_2f4c2ddd9608 | — | 276.2 | 43.5 | tidak |
| n_b0c7120746d0 | n_7fe3dae5918b | Jalan Asia Afrika | 276.4 | 22.9 | tidak |
| n_b0c7120746d0 | n_9533af229941 | — | 10.2 | 73.0 | tidak |
| n_b0c7120746d0 | n_ae1908d37a80 | Jalan Asia Afrika | 96.3 | 2.5 | tidak |
| n_b1b81b30c817 | n_4c81165bc29a | — | 180.3 | 24.9 | tidak |
| n_b1c7e97e4e2b | n_2fd5a7f7315e | Jalan Banceuy | 185.2 | 116.7 | tidak |
| n_b1c7e97e4e2b | n_47dc93cfd4eb | Jalan ABC | 89.5 | 51.2 | tidak |
| n_b1c7e97e4e2b | n_6f70ffad133d | Jalan ABC | 284.5 | 143.3 | tidak |
| n_b1c7e97e4e2b | n_c17781fc1aab | Jalan Banceuy | 349.8 | 85.6 | tidak |
| n_b1e764f551a9 | n_0739e24ee5cd | Jalan Banceuy | 7.2 | 25.7 | tidak |
| n_b1e764f551a9 | n_23baa5088755 | — | 95.9 | 9.6 | tidak |
| n_b1e764f551a9 | n_24f945fab589 | Jalan Banceuy | 186.7 | 59.8 | tidak |
| n_b1fb6b4b4184 | n_31e1ef29de06 | Gang Suniaraja | 172.2 | 83.4 | tidak |
| n_b1fb6b4b4184 | n_47024e083b4a | Jalan Pecinan Lama | 268.3 | 137.9 | tidak |
| n_b1fb6b4b4184 | n_5c334dd209cd | Gang Suniaraja | 332.1 | 48.0 | tidak |
| n_b1fb6b4b4184 | n_953522e868cf | Jalan Pecinan Lama | 88.2 | 76.0 | tidak |
| n_b1fda318f799 | n_56d2c2d472d3 | — | 96.3 | 40.0 | tidak |
| n_b2a8ee6ace2c | n_2f3cc07b03cc | Jalan Otto Iskandardinata | 183.9 | 26.6 | tidak |
| n_b2a8ee6ace2c | n_f338d4b3aae1 | Jalan Otto Iskandardinata | 4.0 | 13.9 | tidak |
| n_b2a8ee6ace2c | n_fbdfc0644c16 | Jalan Haji Sarif | 93.0 | 48.2 | tidak |
| n_b2ac779c8309 | n_6856344b2f67 | Jalan Tamim | 10.4 | 53.2 | tidak |
| n_b2ac779c8309 | n_7d57eb0ed611 | Jalan Jendral Sudirman | 276.6 | 101.1 | tidak |
| n_b2ac779c8309 | n_d681e8b3a14f | Jalan Jendral Sudirman | 97.1 | 37.8 | tidak |
| n_b404decc4346 | n_4cb31958daf4 | Jalan Bapa Supi | 3.9 | 52.2 | tidak |
| n_b404decc4346 | n_edc31b02e5e4 | — | 183.6 | 3.1 | tidak |
| n_b4413cb8a722 | n_35fbd8f1fd70 | — | 168.7 | 34.1 | tidak |
| n_b4413cb8a722 | n_3d61618e2d36 | — | 85.0 | 187.2 | tidak |
| n_b4413cb8a722 | n_b9064bc64a0f | — | 259.2 | 13.3 | tidak |
| n_b4a06f7e2e75 | n_4d3485b93b4e | Jalan Telepon | 182.4 | 160.2 | tidak |
| n_b4a06f7e2e75 | n_a771eaa81b66 | Jalan Lembong | 296.9 | 12.7 | tidak |
| n_b4a06f7e2e75 | n_f4299f2c6584 | Jalan Lembong | 117.1 | 50.8 | tidak |
| n_b5379da7ce4d | n_0836411d4b94 | Jalan Simpang | 276.4 | 14.9 | tidak |
| n_b5379da7ce4d | n_0c3874ae9765 | Jalan Simpang | 95.5 | 33.6 | tidak |
| n_b5379da7ce4d | n_9ee3adc65a2d | — | 6.3 | 16.4 | tidak |
| n_b5477e5b8e49 | n_60fb224ba0ec | Jalan Nursijan | 0.5 | 9.6 | tidak |
| n_b5477e5b8e49 | n_89d1ed96a45c | Jalan Nursijan | 201.6 | 91.5 | tidak |
| n_b584ed661b6f | n_63ac8f54e0d7 | Gang Cikapundung | 293.3 | 172.5 | tidak |
| n_b584ed661b6f | n_9c27fc530e00 | Gang Cikapundung | 76.2 | 23.8 | tidak |
| n_b5a911ac4b46 | n_4ee63e087a89 | Jalan Sasak Gantung | 90.7 | 7.7 | tidak |
| n_b5a911ac4b46 | n_7b0d2d836be0 | Jalan Sasak Gantung | 268.7 | 9.9 | tidak |
| n_b5a911ac4b46 | n_c05670496767 | Gang Sasak Gantung VI | 168.8 | 101.9 | tidak |
| n_b5a911ac4b46 | n_d917294357f3 | Jalan Pangarang | 355.7 | 166.3 | tidak |
| n_b5ab1301ce89 | n_0836411d4b94 | Jalan Simpang | 94.6 | 20.6 | tidak |
| n_b5ab1301ce89 | n_398cde2ac63b | — | 6.4 | 86.6 | tidak |
| n_b5ab1301ce89 | n_54ddedd1d77b | Jalan Simpang | 275.5 | 74.4 | tidak |
| n_b64160662b8d | n_a3744af2c7fd | — | 97.7 | 7.9 | tidak |
| n_b6bd478815d8 | n_37911b1acdb4 | Gang Cikapundung | 276.5 | 112.2 | tidak |
| n_b6bd478815d8 | n_8ec5484f14fe | — | 192.4 | 15.7 | tidak |
| n_b6bd478815d8 | n_f64a33040dc0 | Gang Cikapundung | 105.5 | 35.6 | tidak |
| n_b7215a095dc9 | n_4b005d8c1239 | — | 280.2 | 45.2 | tidak |
| n_b7215a095dc9 | n_65e1ed25cb6b | Jalan Bapa Supi | 12.7 | 3.9 | tidak |
| n_b7215a095dc9 | n_93f83946a293 | Jalan Bapa Supi | 193.4 | 5.4 | tidak |
| n_b7ab342f598f | n_46ca21df7df6 | Jalan Buton | 97.1 | 157.6 | tidak |
| n_b7ab342f598f | n_e53fabf2357e | Jalan Buton | 303.7 | 31.7 | tidak |
| n_b7ab342f598f | n_e704fe432a6f | Jalan Buton | 357.2 | 36.6 | tidak |
| n_b845703898d7 | n_300da12b5383 | Jalan Tera | 97.2 | 24.3 | tidak |
| n_b845703898d7 | n_424a2d5fafb9 | — | 277.2 | 95.0 | tidak |
| n_b845703898d7 | n_424a2d5fafb9 | Jalan Tera | 277.2 | 22.2 | tidak |
| n_b8a6e71c25ab | n_1c7aaed04647 | Jalan Asia Afrika | 111.7 | 41.1 | tidak |
| n_b8a6e71c25ab | n_23e3ec548c07 | Jalan Asia Afrika | 277.9 | 2.7 | tidak |
| n_b8a6e71c25ab | n_795955a2da6d | Jalan Asia Afrika | 98.6 | 5.4 | tidak |
| n_b9064bc64a0f | n_714ef81e1070 | — | 240.3 | 67.9 | tidak |
| n_b9064bc64a0f | n_9d8b2e94ae9f | Gang Sasak Gantung III | 4.5 | 79.6 | tidak |
| n_b9064bc64a0f | n_b4413cb8a722 | — | 79.2 | 13.3 | tidak |
| n_b9abf943ddde | n_5a3aa1980ee0 | — | 3.5 | 83.2 | tidak |
| n_b9abf943ddde | n_6f597d0e9559 | Jalan Pangarang Dalam II | 276.1 | 54.7 | tidak |
| n_b9abf943ddde | n_e14f3272a905 | — | 186.2 | 68.9 | tidak |
| n_ba0aae41e684 | n_4fce4f768e08 | Jalan Dewi Sartika | 5.7 | 16.9 | tidak |
| n_ba0aae41e684 | n_7c46c005ae03 | Jalan Dewi Sartika | 183.3 | 94.8 | tidak |
| n_ba0aae41e684 | n_9bad7a5546a5 | — | 277.4 | 22.8 | tidak |
| n_ba39394ba6e0 | n_404667876830 | Jalan Dalem Kaum | 96.7 | 63.1 | tidak |
| n_ba39394ba6e0 | n_84377f6d6d9f | Jalan Dalem Kaum | 276.7 | 121.6 | tidak |
| n_ba39394ba6e0 | n_e48d875a83a1 | Jalan Pangarang | 172.0 | 84.9 | tidak |
| n_ba39394ba6e0 | n_fe7ac346b985 | Jalan Homan | 7.3 | 147.0 | tidak |
| n_ba941315e691 | n_23b288f2ec0c | — | 359.3 | 17.4 | tidak |
| n_ba941315e691 | n_2d4a9609e291 | Jalan Asia Afrika | 96.6 | 22.8 | tidak |
| n_ba941315e691 | n_72b28a17b364 | Jalan Asia Afrika | 276.4 | 23.8 | tidak |
| n_baaebeceea03 | n_9d8b2e94ae9f | Jalan Sasak Gantung | 94.4 | 61.0 | tidak |
| n_baaebeceea03 | n_d8659808cdc0 | Jalan Sasak Gantung | 274.4 | 31.0 | tidak |
| n_baaebeceea03 | n_e7448b64f435 | Gang Sasak Gantung IV | 201.7 | 165.6 | tidak |
| n_bb503122775e | n_0c99efe1a9f9 | — | 9.1 | 3.9 | tidak |
| n_bb503122775e | n_795955a2da6d | — | 188.1 | 11.8 | tidak |
| n_bc3e1ba44322 | n_120f5df2fda3 | — | 5.7 | 10.2 | tidak |
| n_bc3e1ba44322 | n_3b7c7f33c12f | — | 187.4 | 2.3 | tidak |
| n_bc84f7748b5c | n_1846dc537c88 | Jalan Dalem Kaum | 98.0 | 165.2 | tidak |
| n_bc84f7748b5c | n_51e767c8ad48 | — | 189.0 | 114.9 | tidak |
| n_bc84f7748b5c | n_e439dc338784 | Jalan Dalem Kaum | 277.5 | 70.7 | tidak |
| n_bc96bd0829d6 | n_7d3c0818a821 | — | 193.5 | 108.0 | tidak |
| n_bc96bd0829d6 | n_de72fc5e8b21 | — | 167.2 | 18.6 | tidak |
| n_bc96bd0829d6 | n_f4ba41a0c1b8 | — | 92.7 | 14.4 | tidak |
| n_bcdaf9538801 | n_0508362b3f70 | Jalan Kebon Manggu | 1.1 | 84.1 | tidak |
| n_bcdaf9538801 | n_2343ccc81255 | Jalan Kebon Manggu | 185.0 | 96.5 | tidak |
| n_bcdaf9538801 | n_e209e6c56de3 | Gang Awi Wulung | 278.8 | 25.4 | tidak |
| n_bcdaf9538801 | n_fd38e7184c7e | Gang Awi Wulung | 96.3 | 77.9 | tidak |
| n_bd9622bb9ed5 | n_78856132fcda | — | 7.0 | 8.3 | tidak |
| n_bd9622bb9ed5 | n_f7badb763a53 | — | 96.5 | 68.4 | tidak |
| n_bdacf75cdc83 | n_9121740f37e8 | Jalan Tamblong | 184.7 | 73.8 | tidak |
| n_bdacf75cdc83 | n_d3da89f176c0 | Jalan Tamblong | 358.1 | 16.7 | tidak |
| n_bdacf75cdc83 | n_eb97d2f5c68f | Jalan Tamblong | 22.0 | 16.6 | tidak |
| n_bdbb93f5186a | n_5889b0397a34 | — | 310.9 | 77.5 | tidak |
| n_bdbb93f5186a | n_eba4595603ec | — | 204.1 | 14.9 | tidak |
| n_bdbb93f5186a | n_fcf9fa2321e1 | — | 20.6 | 142.5 | tidak |
| n_be8a0ae2b555 | n_0c66ba30cc87 | Jalan Alun-alun Timur | 185.1 | 147.5 | tidak |
| n_be8a0ae2b555 | n_4300eacd830e | Jalan Asia Afrika | 277.5 | 13.3 | tidak |
| n_be8a0ae2b555 | n_79ae8269af94 | Jalan Asia Afrika | 96.4 | 28.2 | tidak |
| n_bef8f6191d5e | n_513081b8730e | Jalan Sasak Gantung | 270.4 | 20.7 | tidak |
| n_bef8f6191d5e | n_7b0d2d836be0 | Jalan Sasak Gantung | 90.5 | 6.3 | tidak |
| n_bfa36b526e10 | n_8a1c6a32603c | — | 137.7 | 37.1 | tidak |
| n_bfd30c29786d | n_43cbba2d77d3 | — | 356.6 | 7.5 | tidak |
| n_bfd30c29786d | n_940fa24c6cfa | — | 100.0 | 81.5 | tidak |
| n_bfd8a6e108a0 | n_d0f5e23c881c | — | 274.0 | 86.3 | tidak |
| n_bfd8a6e108a0 | n_d917294357f3 | — | 94.3 | 9.9 | tidak |
| n_bfd9b94479a8 | n_7991aae98699 | — | 188.0 | 35.5 | tidak |
| n_bfd9b94479a8 | n_c3ac3a32c87b | — | 6.2 | 64.8 | tidak |
| n_c05670496767 | n_b5a911ac4b46 | Gang Sasak Gantung VI | 348.8 | 101.9 | tidak |
| n_c05670496767 | n_d8659808cdc0 | Gang Sasak Gantung V | 10.4 | 92.6 | tidak |
| n_c05670496767 | n_e7448b64f435 | Gang Sasak Gantung V | 183.2 | 41.2 | tidak |
| n_c07f9654254f | n_433d7265c972 | Gang Disan | 103.8 | 28.7 | tidak |
| n_c07f9654254f | n_d3c08a03fe34 | Gang Disan | 288.2 | 75.2 | tidak |
| n_c07f9654254f | n_d770e5332aaf | — | 186.7 | 92.6 | tidak |
| n_c17781fc1aab | n_31e1ef29de06 | Gang Cikapundung | 275.3 | 89.2 | tidak |
| n_c17781fc1aab | n_37107a737ea0 | Jalan Banceuy | 345.5 | 49.4 | tidak |
| n_c17781fc1aab | n_5ed10fea9711 | Gang Cikapundung | 96.3 | 38.3 | tidak |
| n_c17781fc1aab | n_b1c7e97e4e2b | Jalan Banceuy | 169.8 | 85.6 | tidak |
| n_c1a8a90afcda | n_43407725f974 | — | 331.5 | 35.2 | tidak |
| n_c1a8a90afcda | n_ac133cccbef2 | — | 97.2 | 44.0 | tidak |
| n_c1a8a90afcda | n_fe9e01cded63 | — | 186.8 | 11.5 | tidak |
| n_c1ab3b9becd1 | n_54b7ed91430e | Jalan Dalem Kaum | 275.9 | 60.1 | tidak |
| n_c1ab3b9becd1 | n_7991aae98699 | Jalan Dalem Kaum | 96.5 | 41.1 | tidak |
| n_c1ab3b9becd1 | n_cddde7853ef9 | — | 185.8 | 11.6 | tidak |
| n_c20c801801cd | n_45cc96547103 | — | 204.3 | 100.9 | tidak |
| n_c26e4ac0e2ca | n_a4059c41c616 | — | 92.4 | 52.5 | tidak |
| n_c28272b710a7 | n_11ed0ec75917 | Gang Haji Rais | 272.1 | 42.4 | tidak |
| n_c28272b710a7 | n_4ce1014881d1 | — | 4.5 | 21.8 | tidak |
| n_c28272b710a7 | n_ce52cc20b1af | Gang Haji Rais | 66.0 | 69.8 | tidak |
| n_c285d5887582 | n_0cc4684e28cc | — | 352.0 | 41.5 | tidak |
| n_c285d5887582 | n_6718537b3d60 | — | 93.3 | 72.9 | tidak |
| n_c285d5887582 | n_aa15a44f84c7 | — | 183.2 | 26.8 | tidak |
| n_c2f83ebb08b7 | n_fbdfc0644c16 | — | 194.2 | 72.6 | tidak |
| n_c2fbfb84edab | n_4227b4990df2 | — | 198.5 | 25.4 | tidak |
| n_c3ac3a32c87b | n_1c7aaed04647 | — | 357.8 | 39.6 | tidak |
| n_c3ac3a32c87b | n_bfd9b94479a8 | — | 186.2 | 64.8 | tidak |
| n_c3d7c3c376e5 | n_2e6a62408c73 | — | 234.7 | 26.1 | tidak |
| n_c3d7c3c376e5 | n_93f2e547444d | Jalan Tera | 277.1 | 17.6 | tidak |
| n_c3d7c3c376e5 | n_c4d8477d801b | Jalan Tera | 96.3 | 82.1 | tidak |
| n_c4d8477d801b | n_32220d0f4373 | Jalan Tera | 100.7 | 7.3 | tidak |
| n_c4d8477d801b | n_c3d7c3c376e5 | Jalan Tera | 276.3 | 82.1 | tidak |
| n_c4d8477d801b | n_fcf9fa2321e1 | — | 184.7 | 12.0 | tidak |
| n_c547a23eee9f | n_4de1bc72b70c | Jalan Asia Afrika | 276.9 | 43.8 | tidak |
| n_c547a23eee9f | n_77e69b681346 | — | 7.9 | 10.1 | tidak |
| n_c547a23eee9f | n_def2bfc9db9f | Jalan Asia Afrika | 96.4 | 20.4 | tidak |
| n_c55274907434 | n_846263860fcf | Jalan Merdeka | 185.4 | 71.5 | tidak |
| n_c57a28266702 | n_9fa4dda19b7c | Jalan Kote | 183.6 | 68.3 | tidak |
| n_c57a28266702 | n_d681e8b3a14f | Jalan Kote | 6.1 | 73.9 | tidak |
| n_c57a28266702 | n_fba3fc4afdb0 | — | 268.6 | 73.0 | tidak |
| n_c585768ff077 | n_5794a4d9a5de | Gang Yuda | 190.9 | 77.2 | tidak |
| n_c585768ff077 | n_d770e5332aaf | Gang Yuda | 11.9 | 6.5 | tidak |
| n_c5a675efd860 | n_4cb31958daf4 | Jalan Bapa Supi | 182.2 | 58.1 | tidak |
| n_c5a675efd860 | n_d4dcd5a34d89 | Jalan Bapa Supi | 2.5 | 6.7 | tidak |
| n_c5ca0cca978c | n_c7d250ac8a9d | — | 185.9 | 11.8 | tidak |
| n_c5ca0cca978c | n_def2bfc9db9f | Jalan Asia Afrika | 277.4 | 8.8 | tidak |
| n_c5ca0cca978c | n_e4b3026fe877 | Jalan Asia Afrika | 96.8 | 35.8 | tidak |
| n_c6108c8cb768 | n_2b3f1e051c90 | — | 136.5 | 47.3 | tidak |
| n_c6108c8cb768 | n_2e458dd5499d | — | 275.2 | 6.8 | tidak |
| n_c6108c8cb768 | n_3b7c7f33c12f | — | 49.9 | 54.6 | tidak |
| n_c624cc7fa7e8 | n_27456302df50 | — | 98.7 | 86.0 | tidak |
| n_c624cc7fa7e8 | n_27456302df50 | — | 98.7 | 22.5 | tidak |
| n_c624cc7fa7e8 | n_6edc0fd96e4d | — | 37.8 | 7.1 | tidak |
| n_c62e81493002 | n_95c4990939af | Jalan Pasar Selatan | 114.8 | 47.1 | tidak |
| n_c62e81493002 | n_e93f91fa333e | Jalan Pasar Barat | 4.2 | 53.7 | tidak |
| n_c68c71b66eb6 | n_0e4f2d6f474d | Jalan Sumatra | 9.0 | 48.2 | tidak |
| n_c68c71b66eb6 | n_1c86b5639271 | Jalan Sumatra | 190.2 | 101.0 | tidak |
| n_c68c71b66eb6 | n_cfee106ed9cc | Jalan Natuna | 99.3 | 115.3 | tidak |
| n_c69ef7565490 | n_0508362b3f70 | — | 91.3 | 39.2 | tidak |
| n_c6dafc8179ba | n_897fe9db838b | Jalan Belakang Pasar | 93.1 | 105.2 | tidak |
| n_c71a8de46295 | n_4ee63e087a89 | — | 183.3 | 8.4 | tidak |
| n_c71a8de46295 | n_e04840b1248c | — | 62.2 | 130.0 | tidak |
| n_c76898d4c3fd | n_c9620fefb012 | — | 3.8 | 3.6 | tidak |
| n_c76898d4c3fd | n_cee3fa49e05b | — | 185.2 | 12.0 | tidak |
| n_c7ae29d7ed5d | n_09e5f7aca68f | Jalan Saad | 197.5 | 73.4 | tidak |
| n_c7ae29d7ed5d | n_9121740f37e8 | Jalan Tamblong Dalam | 281.4 | 200.9 | tidak |
| n_c7ae29d7ed5d | n_af7e01c43c3c | Jalan Saad | 16.4 | 7.7 | tidak |
| n_c7d250ac8a9d | n_c5ca0cca978c | — | 5.9 | 11.8 | tidak |
| n_c7d250ac8a9d | n_d246d49533ab | — | 184.8 | 9.8 | tidak |
| n_c7d293ac6340 | n_4677ac462707 | — | 186.0 | 10.4 | tidak |
| n_c7d293ac6340 | n_d246d49533ab | — | 5.3 | 189.2 | tidak |
| n_c8bbdb848f1b | n_1bb55efe20bf | Jalan Suniaraja | 321.9 | 21.0 | tidak |
| n_c8bbdb848f1b | n_81dc7f7b5069 | Jalan Suniaraja | 140.0 | 45.4 | tidak |
| n_c9620fefb012 | n_0c99efe1a9f9 | — | 277.7 | 36.9 | tidak |
| n_c9620fefb012 | n_10dd6cb973eb | — | 335.4 | 23.8 | tidak |
| n_c9620fefb012 | n_c76898d4c3fd | — | 183.8 | 3.6 | tidak |
| n_c9d95080ab79 | n_65097c430183 | Gang Sasak Gantung II | 187.6 | 32.6 | tidak |
| n_c9d95080ab79 | n_e42046934e62 | Gang Sasak Gantung II | 9.0 | 3.7 | tidak |
| n_c9dba40ecbc6 | n_05f368ba9e32 | Jalan Braga | 164.8 | 36.9 | tidak |
| n_c9dba40ecbc6 | n_2e06dd84a83a | Jalan Braga | 344.7 | 49.9 | tidak |
| n_c9fe4e5933ca | n_7414aa33ad83 | Jalan Balonggede | 182.8 | 185.0 | tidak |
| n_c9fe4e5933ca | n_9fa95a4b0ab4 | Jalan Kautamaan Istri | 275.7 | 64.5 | tidak |
| n_c9fe4e5933ca | n_d3c08a03fe34 | Jalan Balonggede | 7.2 | 112.9 | tidak |
| n_c9fe4e5933ca | n_d770e5332aaf | Jalan Sasak Gantung | 92.4 | 74.5 | tidak |
| n_ca3426e7a61d | n_f7ed35303081 | Jalan Jawa | 282.3 | 184.2 | tidak |
| n_ca525c9936b7 | n_67e4312b57cd | — | 15.4 | 8.7 | tidak |
| n_ca525c9936b7 | n_de01911fa3fa | — | 176.7 | 7.0 | tidak |
| n_ca5c4be816b9 | n_5889b0397a34 | — | 187.2 | 42.7 | tidak |
| n_ca5c4be816b9 | n_ca5c4be816b9 | — | 3.4 | 84.7 | tidak |
| n_ca5c4be816b9 | n_ca5c4be816b9 | — | 23.8 | 84.7 | tidak |
| n_ca8026d161cf | n_90b783a3748e | Jalan Cikawao Dalam I | 20.0 | 88.2 | tidak |
| n_ca9404f8be15 | n_4deef5da3af7 | Jalan Otto Iskandardinata | 184.6 | 59.7 | tidak |
| n_cae9a6ba0396 | n_8933d1e2e8cc | — | 187.1 | 25.1 | tidak |
| n_cb248f1a3daa | n_103327d7d8c6 | — | 186.4 | 10.1 | tidak |
| n_cb248f1a3daa | n_187ba455f8c1 | Jalan Asia Afrika | 96.6 | 23.8 | tidak |
| n_cb248f1a3daa | n_ae1908d37a80 | Jalan Asia Afrika | 276.4 | 12.0 | tidak |
| n_cbf5e22af015 | n_0bbb13aadc97 | — | 268.4 | 5.6 | tidak |
| n_cbf5e22af015 | n_62dccaa829e4 | — | 92.8 | 85.1 | tidak |
| n_cddde7853ef9 | n_2e2c31f24c71 | — | 183.3 | 23.6 | tidak |
| n_cddde7853ef9 | n_c1ab3b9becd1 | — | 5.8 | 11.6 | tidak |
| n_ce1889b8d2dc | n_91e06185ef7d | — | 279.3 | 18.1 | tidak |
| n_ce1889b8d2dc | n_fc115b7def5d | — | 11.1 | 43.1 | tidak |
| n_ce1889b8d2dc | n_fc115b7def5d | — | 11.1 | 64.9 | tidak |
| n_ce52cc20b1af | n_1e603cc0d72c | — | 28.1 | 49.2 | tidak |
| n_ce52cc20b1af | n_a8d9d0fda45b | Gang Haji Rais | 349.0 | 44.7 | tidak |
| n_ce52cc20b1af | n_c28272b710a7 | Gang Haji Rais | 246.0 | 69.8 | tidak |
| n_ce58125dadbf | n_4890641db143 | — | 342.8 | 56.8 | tidak |
| n_ce9333ea2895 | n_17cf8f6aedd5 | Jalan Saad | 15.4 | 39.8 | tidak |
| n_ce9333ea2895 | n_af7e01c43c3c | Jalan Saad | 195.7 | 31.1 | tidak |
| n_ce9333ea2895 | n_cf83cd1f2224 | Jalan Ramli | 105.2 | 163.7 | tidak |
| n_cedf7ec55b6c | n_6d7d2b554439 | — | 99.2 | 7.0 | tidak |
| n_cedf7ec55b6c | n_794ed9fc2ae8 | Jalan Lengkong Besar | 186.2 | 55.7 | tidak |
| n_cedf7ec55b6c | n_ac5ce3d2bd7d | Jalan Lengkong Besar | 6.8 | 14.6 | tidak |
| n_cee3fa49e05b | n_4300eacd830e | Jalan Asia Afrika | 99.0 | 11.3 | tidak |
| n_cee3fa49e05b | n_795955a2da6d | Jalan Asia Afrika | 277.6 | 37.0 | tidak |
| n_cee3fa49e05b | n_c76898d4c3fd | — | 5.2 | 12.0 | tidak |
| n_cee622607e7e | n_190348ac42dd | Jalan Belakang Factory | 96.8 | 86.7 | tidak |
| n_cee622607e7e | n_6760b8e55b4e | — | 4.6 | 63.0 | tidak |
| n_cee622607e7e | n_67e4312b57cd | Jalan Belakang Factory | 276.2 | 4.5 | tidak |
| n_cf0684b10157 | n_1a54ee3a44cf | Jalan Otto Iskandardinata | 185.2 | 8.0 | tidak |
| n_cf0684b10157 | n_29272c854acc | Jalan Otto Iskandardinata | 4.5 | 117.9 | tidak |
| n_cf0684b10157 | n_4000a407b832 | Jalan Karanganyar | 277.4 | 74.7 | tidak |
| n_cf0684b10157 | n_51e767c8ad48 | Jalan Kepatihan | 95.2 | 69.2 | tidak |
| n_cf0988b84790 | n_93f83946a293 | Jalan Bapa Nalim | 285.8 | 139.6 | tidak |
| n_cf669bba7ac7 | n_155a09f94f49 | Jalan Kejaksaan | 264.0 | 45.5 | tidak |
| n_cf669bba7ac7 | n_46c565c62384 | — | 166.4 | 181.6 | tidak |
| n_cf669bba7ac7 | n_4d3485b93b4e | Jalan Kejaksaan | 78.8 | 37.6 | tidak |
| n_cf83cd1f2224 | n_ce9333ea2895 | Jalan Ramli | 285.2 | 163.7 | tidak |
| n_cfee106ed9cc | n_2c8615b3c3b5 | Jalan Cibuntut | 175.2 | 60.9 | tidak |
| n_cfee106ed9cc | n_8533ab81cb1f | Jalan Natuna | 104.1 | 385.3 | tidak |
| n_cfee106ed9cc | n_c68c71b66eb6 | Jalan Natuna | 279.3 | 115.3 | tidak |
| n_cffe56796f65 | n_434680246852 | Jalan Pasundan | 3.9 | 18.1 | tidak |
| n_cffe56796f65 | n_4df2bf23ff55 | Jalan Pasundan | 183.9 | 40.5 | tidak |
| n_cffe56796f65 | n_5c487f6b151a | Gang Wakaf | 92.6 | 19.6 | tidak |
| n_d0abb2f91108 | n_715062d61cb4 | Jalan Embong | 17.2 | 81.1 | tidak |
| n_d0abb2f91108 | n_85982270d1c9 | Jalan Asia Afrika | 277.3 | 48.9 | tidak |
| n_d0abb2f91108 | n_f8883ce4f08c | Jalan Asia Afrika | 97.5 | 107.5 | tidak |
| n_d0b01dc865f3 | n_a13259e3ec87 | Jalan Balonggede | 4.8 | 13.6 | tidak |
| n_d0b01dc865f3 | n_ae74fa346c73 | — | 268.1 | 27.7 | tidak |
| n_d0b01dc865f3 | n_d3c08a03fe34 | Jalan Balonggede | 185.1 | 39.1 | tidak |
| n_d0f5e23c881c | n_bfd8a6e108a0 | — | 94.0 | 86.3 | tidak |
| n_d246d49533ab | n_34c59b1e171a | — | 276.4 | 8.1 | tidak |
| n_d246d49533ab | n_c7d250ac8a9d | — | 4.8 | 9.8 | tidak |
| n_d246d49533ab | n_c7d293ac6340 | — | 185.3 | 189.2 | tidak |
| n_d27fb1a7b025 | n_a0d5b65b9b49 | — | 85.6 | 4.5 | tidak |
| n_d27fb1a7b025 | n_eb8377ba2c19 | — | 293.5 | 44.0 | tidak |
| n_d2b6e0dc253e | n_7f933464411a | Jalan Dewi Sartika | 5.6 | 78.1 | tidak |
| n_d2b6e0dc253e | n_995b0484509e | Gang Ereh | 300.8 | 111.2 | tidak |
| n_d2b6e0dc253e | n_f117c8e79eec | Jalan Dewi Sartika | 185.3 | 73.9 | tidak |
| n_d378761d5516 | n_19d16739e564 | Gang Apandi Dalam | 178.5 | 57.7 | tidak |
| n_d378761d5516 | n_66d2f66274b1 | Gang Apandi Dalam | 358.1 | 2.0 | tidak |
| n_d3808438c63a | n_2a0d2cbdd6da | — | 280.6 | 10.7 | tidak |
| n_d3808438c63a | n_91e06185ef7d | — | 191.1 | 43.3 | tidak |
| n_d3808438c63a | n_fc115b7def5d | — | 100.0 | 18.1 | tidak |
| n_d3c08a03fe34 | n_c07f9654254f | Gang Disan | 108.2 | 75.2 | tidak |
| n_d3c08a03fe34 | n_c9fe4e5933ca | Jalan Balonggede | 187.2 | 112.9 | tidak |
| n_d3c08a03fe34 | n_d0b01dc865f3 | Jalan Balonggede | 5.1 | 39.1 | tidak |
| n_d3da89f176c0 | n_61df7d104c9e | Jalan Kejaksaan | 278.7 | 96.5 | tidak |
| n_d3da89f176c0 | n_869bf76b0990 | Jalan Tamblong | 7.1 | 41.9 | tidak |
| n_d3da89f176c0 | n_bdacf75cdc83 | Jalan Tamblong | 178.1 | 16.7 | tidak |
| n_d47198ffcebc | n_106f4d0d4e17 | Jalan Asia Afrika | 97.7 | 40.8 | tidak |
| n_d47198ffcebc | n_49231f48d6d3 | — | 187.4 | 33.3 | tidak |
| n_d47198ffcebc | n_f15418fca279 | Jalan Asia Afrika | 276.3 | 20.0 | tidak |
| n_d48afd65c261 | n_8f7c938d3b51 | Jalan Suniaraja | 263.2 | 63.0 | tidak |
| n_d48afd65c261 | n_acc813edad5e | Jalan Suniaraja | 91.4 | 46.2 | tidak |
| n_d48afd65c261 | n_df00d6cc1639 | Jalan Banceuy | 184.5 | 77.4 | tidak |
| n_d4dcd5a34d89 | n_8366e2b0f5f6 | Jalan Paledang | 95.7 | 243.8 | tidak |
| n_d4dcd5a34d89 | n_93f83946a293 | Jalan Bapa Supi | 11.3 | 53.7 | tidak |
| n_d4dcd5a34d89 | n_9ab533ab814d | Jalan Paledang | 274.7 | 103.4 | tidak |
| n_d4dcd5a34d89 | n_c5a675efd860 | Jalan Bapa Supi | 182.5 | 6.7 | tidak |
| n_d5aba8966f74 | n_83f95e6ad7f2 | — | 40.0 | 23.4 | tidak |
| n_d5aef92b8941 | n_1c86b5639271 | Jalan Sumatra | 16.1 | 42.0 | tidak |
| n_d5aef92b8941 | n_d869bba985a1 | — | 304.4 | 12.7 | tidak |
| n_d5aef92b8941 | n_f2946ea912c6 | Jalan Sumatra | 213.9 | 14.5 | tidak |
| n_d6556de204d1 | n_0e4f2d6f474d | Jalan Tera | 98.8 | 117.6 | tidak |
| n_d6556de204d1 | n_915793dc3211 | Jalan Tera | 278.1 | 32.1 | tidak |
| n_d6556de204d1 | n_a7644d766f68 | — | 251.5 | 46.5 | tidak |
| n_d681e8b3a14f | n_a670fb914434 | Jalan Jendral Sudirman | 96.9 | 70.2 | tidak |
| n_d681e8b3a14f | n_b2ac779c8309 | Jalan Jendral Sudirman | 277.1 | 37.8 | tidak |
| n_d681e8b3a14f | n_c57a28266702 | Jalan Kote | 186.1 | 73.9 | tidak |
| n_d739e7d5a04a | n_05f368ba9e32 | — | 74.4 | 19.6 | tidak |
| n_d770e5332aaf | n_98e22af2e322 | Jalan Sasak Gantung | 97.5 | 48.6 | tidak |
| n_d770e5332aaf | n_c07f9654254f | — | 6.7 | 92.6 | tidak |
| n_d770e5332aaf | n_c585768ff077 | Gang Yuda | 191.9 | 6.5 | tidak |
| n_d770e5332aaf | n_c9fe4e5933ca | Jalan Sasak Gantung | 272.4 | 74.5 | tidak |
| n_d7929baae1e7 | n_ef7fb74a817d | Jalan Dr. Ir. Sukarno | 186.8 | 43.5 | tidak |
| n_d7929baae1e7 | n_ef7fb74a817d | — | 186.8 | 68.7 | tidak |
| n_d7929baae1e7 | n_fa018b3af72f | Jalan Dr. Ir. Sukarno | 8.2 | 27.8 | tidak |
| n_d7bc72a8583d | n_30ff7b97e226 | Jalan Naripan | 280.3 | 44.8 | tidak |
| n_d7bc72a8583d | n_680a74e217cf | Jalan Naripan | 100.1 | 39.4 | tidak |
| n_d7bc72a8583d | n_6c28e9c0d982 | — | 64.7 | 56.1 | tidak |
| n_d8659808cdc0 | n_4ee63e087a89 | Jalan Sasak Gantung | 274.4 | 24.8 | tidak |
| n_d8659808cdc0 | n_baaebeceea03 | Jalan Sasak Gantung | 94.4 | 31.0 | tidak |
| n_d8659808cdc0 | n_c05670496767 | Gang Sasak Gantung V | 190.4 | 92.6 | tidak |
| n_d869bba985a1 | n_3085009c709d | — | 1.5 | 36.9 | tidak |
| n_d869bba985a1 | n_d5aef92b8941 | — | 124.4 | 12.7 | tidak |
| n_d8edfe8e2e0b | n_4a3ed80d8cbf | Jalan Kalipah Apo | 96.1 | 375.1 | tidak |
| n_d917294357f3 | n_472378187dd4 | — | 96.0 | 70.3 | tidak |
| n_d917294357f3 | n_b5a911ac4b46 | Jalan Pangarang | 175.7 | 166.3 | tidak |
| n_d917294357f3 | n_bfd8a6e108a0 | — | 274.3 | 9.9 | tidak |
| n_d917294357f3 | n_eba752846d28 | Jalan Pangarang | 337.8 | 45.7 | tidak |
| n_d92fc8b7256e | n_3c9df0373bab | Jalan Kebon Manggu | 6.6 | 2.0 | tidak |
| n_d92fc8b7256e | n_9dc743b1570c | Jalan Kebon Manggu | 185.9 | 79.5 | tidak |
| n_d972c7112234 | n_6a6b0a773638 | — | 85.6 | 59.2 | tidak |
| n_d972c7112234 | n_df0e33cd7eee | — | 185.4 | 7.4 | tidak |
| n_d98432651fa2 | n_e9b076b6e9a2 | — | 118.8 | 10.5 | tidak |
| n_d9a23b164521 | n_24760710b3df | Jalan Asia Afrika | 97.0 | 16.0 | tidak |
| n_d9a23b164521 | n_548df1d953f0 | Jalan Asia Afrika | 276.4 | 9.6 | tidak |
| n_d9a23b164521 | n_a58a42f4304d | — | 9.8 | 23.0 | tidak |
| n_db8559bdd45a | n_fba3fc4afdb0 | — | 179.8 | 35.8 | tidak |
| n_dbe771bc685c | n_3a75a8922125 | — | 140.2 | 107.0 | tidak |
| n_dbe771bc685c | n_8ede16d6dfb9 | — | 350.6 | 30.4 | tidak |
| n_dc226c2ca361 | n_37943582a5e2 | Jalan Lengkong Besar | 145.0 | 30.7 | tidak |
| n_dc226c2ca361 | n_9ffe2760d7ef | Jalan Lengkong Besar | 343.3 | 63.5 | tidak |
| n_dc226c2ca361 | n_eb4aeed22907 | Jalan Kolektor | 85.8 | 157.4 | tidak |
| n_dc7b1b67de70 | n_2d1db28baa12 | — | 185.1 | 3.7 | tidak |
| n_dc7b1b67de70 | n_46c565c62384 | — | 6.2 | 8.6 | tidak |
| n_dc8f09d777de | n_1a54ee3a44cf | Jalan Kepatihan | 270.6 | 51.1 | tidak |
| n_dc8f09d777de | n_893d0407d5eb | — | 187.1 | 8.7 | tidak |
| n_dc8f09d777de | n_a459b236bad8 | Jalan Kepatihan | 97.0 | 19.2 | tidak |
| n_dcffdee10c0a | n_a551d0e70edc | Gang Awi Wulung | 89.7 | 10.1 | tidak |
| n_dcffdee10c0a | n_fd38e7184c7e | Gang Awi Wulung | 277.3 | 36.6 | tidak |
| n_dd3005ab5b4a | n_00abb23e7793 | — | 6.8 | 86.7 | tidak |
| n_dd3005ab5b4a | n_2afcdaa79bac | — | 213.9 | 20.8 | tidak |
| n_dd3005ab5b4a | n_98d4d836d0cf | — | 103.2 | 38.1 | tidak |
| n_de01911fa3fa | n_2fa84b1985a5 | — | 96.3 | 30.8 | tidak |
| n_de01911fa3fa | n_442ac003c0da | — | 275.5 | 16.9 | tidak |
| n_de01911fa3fa | n_ca525c9936b7 | — | 356.7 | 7.0 | tidak |
| n_de01911fa3fa | n_f07ca9c95ec0 | — | 177.2 | 21.4 | tidak |
| n_de72fc5e8b21 | n_26bbc027600f | — | 181.2 | 69.9 | tidak |
| n_de72fc5e8b21 | n_bc96bd0829d6 | — | 347.2 | 18.6 | tidak |
| n_de72fc5e8b21 | n_e9bae178ebe1 | — | 94.6 | 18.2 | tidak |
| n_de734cec8b6c | n_3d61618e2d36 | — | 284.1 | 51.5 | tidak |
| n_def2bfc9db9f | n_2374e54da87b | — | 5.0 | 9.2 | tidak |
| n_def2bfc9db9f | n_c547a23eee9f | Jalan Asia Afrika | 276.4 | 20.4 | tidak |
| n_def2bfc9db9f | n_c5ca0cca978c | Jalan Asia Afrika | 97.4 | 8.8 | tidak |
| n_df00d6cc1639 | n_6903682cf85a | Jalan Banceuy | 222.9 | 51.2 | tidak |
| n_df00d6cc1639 | n_7e14e2b43452 | — | 97.8 | 40.7 | tidak |
| n_df00d6cc1639 | n_d48afd65c261 | Jalan Banceuy | 4.5 | 77.4 | tidak |
| n_df0e33cd7eee | n_298c25de3022 | Jalan Asia Afrika | 276.5 | 95.2 | tidak |
| n_df0e33cd7eee | n_d972c7112234 | — | 5.4 | 7.4 | tidak |
| n_df0e33cd7eee | n_fb82a8642071 | Jalan Asia Afrika | 96.3 | 58.5 | tidak |
| n_df27e04577b5 | n_3495d92d7276 | Gang Ardisasmita | 309.0 | 52.8 | tidak |
| n_df27e04577b5 | n_65e1ed25cb6b | Jalan Ardisasmita | 267.1 | 154.7 | tidak |
| n_df27e04577b5 | n_6c4740f405ba | Gang Ardisasmita | 112.3 | 35.2 | tidak |
| n_df520ae94bcc | n_2343ccc81255 | Jalan Kebon Manggu | 4.4 | 76.0 | tidak |
| n_e04840b1248c | n_c71a8de46295 | — | 242.2 | 130.0 | tidak |
| n_e14f3272a905 | n_332ccc4bc7b6 | Jalan Pangarang Dalam I | 91.8 | 45.3 | tidak |
| n_e14f3272a905 | n_b9abf943ddde | — | 6.2 | 68.9 | tidak |
| n_e14f3272a905 | n_eba752846d28 | Jalan Pangarang Dalam I | 261.5 | 41.6 | tidak |
| n_e1ebe0b64457 | n_3c23c12f9b4a | — | 96.7 | 10.9 | tidak |
| n_e1ebe0b64457 | n_52139c89badc | — | 275.4 | 58.9 | tidak |
| n_e209e6c56de3 | n_753aa61b2c4a | Gang Awi Wulung | 285.6 | 29.1 | tidak |
| n_e209e6c56de3 | n_a133f47260c5 | — | 230.4 | 73.9 | tidak |
| n_e209e6c56de3 | n_bcdaf9538801 | Gang Awi Wulung | 98.8 | 25.4 | tidak |
| n_e33bfdc884d1 | n_6990fd7cf8ef | — | 274.5 | 21.3 | tidak |
| n_e3c945926846 | n_5092739963f5 | — | 249.8 | 61.0 | tidak |
| n_e3c945926846 | n_59a5d006eeb7 | Jalan Pasar Barat | 172.8 | 19.5 | tidak |
| n_e3c945926846 | n_a4486351afab | Jalan Pasar Barat | 355.9 | 78.5 | tidak |
| n_e40fff08a4cc | n_9ab533ab814d | Jalan Nursijan | 5.5 | 10.1 | tidak |
| n_e40fff08a4cc | n_eb4aeed22907 | Jalan Nursijan | 182.2 | 28.8 | tidak |
| n_e42046934e62 | n_9be0f27710e2 | Jalan Sasak Gantung | 97.4 | 28.4 | tidak |
| n_e42046934e62 | n_9d8b2e94ae9f | Jalan Sasak Gantung | 276.3 | 41.4 | tidak |
| n_e42046934e62 | n_c9d95080ab79 | Gang Sasak Gantung II | 189.0 | 3.7 | tidak |
| n_e439dc338784 | n_29272c854acc | Jalan Dalem Kaum | 278.6 | 7.3 | tidak |
| n_e439dc338784 | n_bc84f7748b5c | Jalan Dalem Kaum | 97.5 | 70.7 | tidak |
| n_e48d875a83a1 | n_5c9f54bc74cb | Jalan Pangarang | 157.5 | 62.4 | tidak |
| n_e48d875a83a1 | n_6f597d0e9559 | Jalan Pangarang Dalam II | 88.0 | 31.0 | tidak |
| n_e48d875a83a1 | n_ba39394ba6e0 | Jalan Pangarang | 352.0 | 84.9 | tidak |
| n_e4b3026fe877 | n_7c4d3b8dc864 | Jalan Asia Afrika | 97.1 | 21.5 | tidak |
| n_e4b3026fe877 | n_c5ca0cca978c | Jalan Asia Afrika | 276.8 | 35.8 | tidak |
| n_e4b3026fe877 | n_e99fd56196ba | — | 3.4 | 11.1 | tidak |
| n_e53fabf2357e | n_670e2a03ac80 | Jalan Van De Venter | 234.7 | 49.4 | tidak |
| n_e53fabf2357e | n_b7ab342f598f | Jalan Buton | 123.7 | 31.7 | tidak |
| n_e53fabf2357e | n_e704fe432a6f | Jalan Van De Venter | 52.3 | 31.0 | tidak |
| n_e55ee68fd14b | n_300da12b5383 | Jalan Tera | 278.1 | 49.4 | tidak |
| n_e55ee68fd14b | n_915793dc3211 | Jalan Tera | 98.1 | 9.7 | tidak |
| n_e55ee68fd14b | n_f427da47ad58 | — | 185.7 | 53.0 | tidak |
| n_e704fe432a6f | n_2c8615b3c3b5 | Jalan Cibuntut | 353.5 | 84.6 | tidak |
| n_e704fe432a6f | n_b7ab342f598f | Jalan Buton | 177.2 | 36.6 | tidak |
| n_e704fe432a6f | n_e53fabf2357e | Jalan Van De Venter | 232.3 | 31.0 | tidak |
| n_e704fe432a6f | n_f1aad2866b66 | Jalan Van De Venter | 55.8 | 158.1 | tidak |
| n_e7448b64f435 | n_4057807057f5 | Gang Sasak Gantung IV | 257.2 | 41.1 | tidak |
| n_e7448b64f435 | n_baaebeceea03 | Gang Sasak Gantung IV | 21.7 | 165.6 | tidak |
| n_e7448b64f435 | n_c05670496767 | Gang Sasak Gantung V | 3.2 | 41.2 | tidak |
| n_e7593d813deb | n_3a3cb97c9deb | — | 163.9 | 40.9 | tidak |
| n_e7bb6294081a | n_3d61618e2d36 | Jalan Lengkong Besar | 342.9 | 27.5 | tidak |
| n_e7bb6294081a | n_65c32334448a | Jalan Lengkong Besar | 180.9 | 54.2 | tidak |
| n_e7bb6294081a | n_97f61b589d04 | Jalan Cikawao | 144.8 | 50.9 | tidak |
| n_e7f71fa45c17 | n_398cde2ac63b | Jalan Kepatihan | 277.2 | 171.6 | tidak |
| n_e7f71fa45c17 | n_5c15bf36c02e | Jalan Kepatihan | 133.4 | 20.5 | tidak |
| n_e895724799dc | n_7956f8655af1 | — | 92.3 | 9.5 | tidak |
| n_e895724799dc | n_eaef5b627d23 | — | 270.3 | 32.6 | tidak |
| n_e8fc8c879a8b | n_17c8def345b5 | Jalan Tamim | 8.8 | 56.9 | tidak |
| n_e8fc8c879a8b | n_37c2276b1017 | Jalan Tamim | 187.1 | 36.9 | tidak |
| n_e8fc8c879a8b | n_f338d4b3aae1 | — | 93.0 | 103.1 | tidak |
| n_e93f91fa333e | n_59a5d006eeb7 | Jalan Pasar Barat | 2.3 | 47.0 | tidak |
| n_e93f91fa333e | n_897fe9db838b | Jalan Belakang Pasar | 272.4 | 100.4 | tidak |
| n_e93f91fa333e | n_c62e81493002 | Jalan Pasar Barat | 184.2 | 53.7 | tidak |
| n_e99fd56196ba | n_2374e54da87b | — | 274.5 | 59.1 | tidak |
| n_e99fd56196ba | n_e4b3026fe877 | — | 183.4 | 11.1 | tidak |
| n_e9b076b6e9a2 | n_2257937bc727 | — | 209.7 | 8.7 | tidak |
| n_e9b076b6e9a2 | n_45cc96547103 | — | 118.2 | 65.8 | tidak |
| n_e9b076b6e9a2 | n_d98432651fa2 | — | 298.8 | 10.5 | tidak |
| n_e9bae178ebe1 | n_5a433d5404d2 | Jalan Stasiun Selatan | 181.7 | 67.3 | tidak |
| n_e9bae178ebe1 | n_de72fc5e8b21 | — | 274.6 | 18.2 | tidak |
| n_e9bae178ebe1 | n_f4ba41a0c1b8 | Jalan Stasiun Selatan | 336.9 | 24.6 | tidak |
| n_ea1ab0588a4f | n_8d18d36a2b1d | — | 272.6 | 61.1 | tidak |
| n_ea365fcaed26 | n_433d7265c972 | Gang Disan | 281.4 | 73.8 | tidak |
| n_ea365fcaed26 | n_71b7f0c6de36 | Jalan Pasundan | 182.4 | 83.9 | tidak |
| n_ea365fcaed26 | n_7b342a76379e | Jalan Cakradireja | 115.8 | 93.6 | tidak |
| n_ea365fcaed26 | n_8d18d36a2b1d | Jalan Pasundan | 1.8 | 76.6 | tidak |
| n_eaef5b627d23 | n_06850bd867fb | — | 189.7 | 16.6 | tidak |
| n_eaef5b627d23 | n_0cfd65379dfa | — | 265.7 | 29.6 | tidak |
| n_eaef5b627d23 | n_e895724799dc | — | 90.3 | 32.6 | tidak |
| n_eb4aeed22907 | n_dc226c2ca361 | Jalan Kolektor | 265.8 | 157.4 | tidak |
| n_eb4aeed22907 | n_e40fff08a4cc | Jalan Nursijan | 2.2 | 28.8 | tidak |
| n_eb4aeed22907 | n_f821471220cd | Jalan Nursijan | 180.4 | 30.7 | tidak |
| n_eb8377ba2c19 | n_27059c92f4bf | — | 186.6 | 72.4 | tidak |
| n_eb8377ba2c19 | n_767d18affd14 | — | 32.8 | 20.8 | tidak |
| n_eb8377ba2c19 | n_d27fb1a7b025 | — | 113.5 | 44.0 | tidak |
| n_eb97d2f5c68f | n_87b0f238d5de | Jalan Tamblong | 7.6 | 42.5 | tidak |
| n_eb97d2f5c68f | n_bdacf75cdc83 | Jalan Tamblong | 202.0 | 16.6 | tidak |
| n_eb97d2f5c68f | n_f42cdcc0818e | Jalan Kejaksaan | 104.9 | 7.8 | tidak |
| n_eba057a7b80a | n_343f046dfc8f | Jalan Cibadak | 96.6 | 401.4 | tidak |
| n_eba4595603ec | n_a771eaa81b66 | Jalan Lembong | 117.8 | 26.6 | tidak |
| n_eba4595603ec | n_bdbb93f5186a | — | 24.1 | 14.9 | tidak |
| n_eba4595603ec | n_ed6c94059a0b | Jalan Lembong | 296.8 | 59.3 | tidak |
| n_eba752846d28 | n_5c9f54bc74cb | Jalan Pangarang | 328.5 | 25.5 | tidak |
| n_eba752846d28 | n_d917294357f3 | Jalan Pangarang | 157.8 | 45.7 | tidak |
| n_eba752846d28 | n_e14f3272a905 | Jalan Pangarang Dalam I | 81.5 | 41.6 | tidak |
| n_ece3c444887e | n_37107a737ea0 | — | 255.8 | 41.8 | tidak |
| n_ed629100205e | n_fd38e7184c7e | — | 189.9 | 75.0 | tidak |
| n_ed6c94059a0b | n_8a1c6a32603c | Jalan Morce | 178.3 | 109.8 | tidak |
| n_ed6c94059a0b | n_aee0e38f99b1 | Jalan Lembong | 296.9 | 7.3 | tidak |
| n_ed6c94059a0b | n_eba4595603ec | Jalan Lembong | 116.8 | 59.3 | tidak |
| n_edc31b02e5e4 | n_918e5a81931c | Jalan Jati | 273.8 | 101.6 | tidak |
| n_edc31b02e5e4 | n_b404decc4346 | — | 3.6 | 3.1 | tidak |
| n_edc31b02e5e4 | n_faeaca3c522c | Jalan Jati | 101.8 | 140.1 | tidak |
| n_ee6593cb02df | n_33514e2ff448 | Gang Durahman | 99.9 | 1.9 | tidak |
| n_ee6593cb02df | n_4b580076ac4c | — | 280.5 | 76.6 | tidak |
| n_eec8bcb2e8bd | n_ac133cccbef2 | — | 187.5 | 20.6 | tidak |
| n_ef08b38968d6 | n_4c0a3eae2691 | Gang Sasak Gantung I | 139.7 | 40.8 | tidak |
| n_ef08b38968d6 | n_9be0f27710e2 | Gang Sasak Gantung I | 353.7 | 3.4 | tidak |
| n_ef7360d8bafe | n_0312ad6aa200 | — | 286.8 | 17.4 | tidak |
| n_ef7360d8bafe | n_4792318d7526 | Jalan Kautamaan Istri | 245.8 | 12.8 | tidak |
| n_ef7360d8bafe | n_9205698ba61c | Jalan Kautamaan Istri | 95.1 | 43.7 | tidak |
| n_ef7fb74a817d | n_349fc1a95034 | Jalan Dr. Ir. Sukarno | 186.8 | 108.9 | tidak |
| n_ef7fb74a817d | n_d7929baae1e7 | Jalan Dr. Ir. Sukarno | 6.8 | 43.5 | tidak |
| n_ef7fb74a817d | n_d7929baae1e7 | — | 6.8 | 68.7 | tidak |
| n_f07ca9c95ec0 | n_de01911fa3fa | — | 357.2 | 21.4 | tidak |
| n_f0877701234f | n_6d7d2b554439 | — | 183.5 | 101.8 | tidak |
| n_f0877701234f | n_ac5ce3d2bd7d | — | 278.6 | 6.1 | tidak |
| n_f109f70939f8 | n_47024e083b4a | Jalan Otto Iskandardinata | 182.9 | 66.2 | tidak |
| n_f109f70939f8 | n_52796a8bf824 | Jalan Otto Iskandardinata | 5.2 | 112.5 | tidak |
| n_f109f70939f8 | n_89e12ded4b8e | Jalan Otto Iskandardinata | 191.7 | 25.8 | tidak |
| n_f117c8e79eec | n_4fce4f768e08 | Jalan Dewi Sartika | 185.4 | 77.8 | tidak |
| n_f117c8e79eec | n_7d13ec0956b9 | Jalan Kautamaan Istri | 278.8 | 42.4 | tidak |
| n_f117c8e79eec | n_9fa95a4b0ab4 | Jalan Kautamaan Istri | 99.8 | 54.0 | tidak |
| n_f117c8e79eec | n_d2b6e0dc253e | Jalan Dewi Sartika | 5.3 | 73.9 | tidak |
| n_f15418fca279 | n_52c38fd85576 | Jalan Asia Afrika | 276.6 | 10.6 | tidak |
| n_f15418fca279 | n_5e2d4abc1c3d | — | 186.9 | 32.0 | tidak |
| n_f15418fca279 | n_d47198ffcebc | Jalan Asia Afrika | 96.3 | 20.0 | tidak |
| n_f1a0751d0787 | n_41834b8d3a4c | Jalan Lembong | 117.2 | 12.7 | tidak |
| n_f1a0751d0787 | n_4227b4990df2 | — | 28.7 | 68.3 | tidak |
| n_f1a0751d0787 | n_f4299f2c6584 | Jalan Lembong | 297.2 | 17.2 | tidak |
| n_f1aad2866b66 | n_e704fe432a6f | Jalan Van De Venter | 235.8 | 158.1 | tidak |
| n_f1be9e3fb112 | n_020cb7586196 | — | 282.5 | 85.3 | tidak |
| n_f1be9e3fb112 | n_48695ab9537c | Jalan Nursijan | 358.5 | 17.6 | tidak |
| n_f1be9e3fb112 | n_9ab533ab814d | Jalan Nursijan | 184.1 | 43.0 | tidak |
| n_f1e26b3b0ac8 | n_09e5f7aca68f | Jalan Naripan | 280.5 | 106.8 | tidak |
| n_f1e26b3b0ac8 | n_6ac2ad9092db | Jalan Naripan | 100.5 | 60.0 | tidak |
| n_f1e26b3b0ac8 | n_af7e01c43c3c | — | 320.2 | 167.7 | tidak |
| n_f212032e2d06 | n_f71883e30659 | Jalan Abdul Sukur | 80.4 | 37.2 | tidak |
| n_f212032e2d06 | n_f821471220cd | Jalan Abdul Sukur | 277.7 | 67.3 | tidak |
| n_f2946ea912c6 | n_3358349e9411 | — | 259.7 | 60.1 | tidak |
| n_f2946ea912c6 | n_9e68a83b8077 | Jalan Sumatra | 243.0 | 76.9 | tidak |
| n_f2946ea912c6 | n_d5aef92b8941 | Jalan Sumatra | 33.9 | 14.5 | tidak |
| n_f338d4b3aae1 | n_028920be1699 | Jalan Otto Iskandardinata | 3.9 | 70.6 | tidak |
| n_f338d4b3aae1 | n_b2a8ee6ace2c | Jalan Otto Iskandardinata | 184.0 | 13.9 | tidak |
| n_f338d4b3aae1 | n_e8fc8c879a8b | — | 273.0 | 103.1 | tidak |
| n_f427da47ad58 | n_704500ff53a9 | — | 192.8 | 45.5 | tidak |
| n_f427da47ad58 | n_704500ff53a9 | — | 192.8 | 191.7 | tidak |
| n_f427da47ad58 | n_e55ee68fd14b | — | 5.7 | 53.0 | tidak |
| n_f4299f2c6584 | n_64a2da5f903a | — | 33.6 | 12.8 | tidak |
| n_f4299f2c6584 | n_767d18affd14 | — | 221.0 | 10.2 | tidak |
| n_f4299f2c6584 | n_b4a06f7e2e75 | Jalan Lembong | 297.1 | 50.8 | tidak |
| n_f4299f2c6584 | n_f1a0751d0787 | Jalan Lembong | 117.2 | 17.2 | tidak |
| n_f42cdcc0818e | n_5d0518d68dfb | Jalan Kejaksaan | 104.3 | 190.4 | tidak |
| n_f42cdcc0818e | n_eb97d2f5c68f | Jalan Kejaksaan | 284.9 | 7.8 | tidak |
| n_f471caeade2f | n_1962dc40f15b | Jalan Stasiun Timur | 48.3 | 29.3 | tidak |
| n_f471caeade2f | n_2f39e0d6d4ad | Jalan Stasiun Timur | 305.9 | 74.2 | tidak |
| n_f4ba41a0c1b8 | n_bc96bd0829d6 | — | 272.7 | 14.4 | tidak |
| n_f4ba41a0c1b8 | n_e9bae178ebe1 | Jalan Stasiun Selatan | 156.9 | 24.6 | tidak |
| n_f55dcddc2539 | n_1213fc4fcf32 | — | 45.9 | 22.2 | tidak |
| n_f55dcddc2539 | n_64611e825f87 | Jalan Asia Afrika | 277.2 | 44.9 | tidak |
| n_f55dcddc2539 | n_85982270d1c9 | Jalan Asia Afrika | 97.7 | 17.6 | tidak |
| n_f612361169d3 | n_347b296798e8 | — | 6.0 | 35.7 | tidak |
| n_f64a33040dc0 | n_b6bd478815d8 | Gang Cikapundung | 285.5 | 35.6 | tidak |
| n_f64a33040dc0 | n_faa7de0a4d5c | — | 181.9 | 126.9 | tidak |
| n_f71883e30659 | n_4cb31958daf4 | Jalan Abdul Sukur | 97.6 | 8.1 | tidak |
| n_f71883e30659 | n_f212032e2d06 | Jalan Abdul Sukur | 260.4 | 37.2 | tidak |
| n_f7badb763a53 | n_2d4a9609e291 | — | 5.9 | 8.3 | tidak |
| n_f7badb763a53 | n_bd9622bb9ed5 | — | 276.5 | 68.4 | tidak |
| n_f7ed35303081 | n_ca3426e7a61d | Jalan Jawa | 102.3 | 184.2 | tidak |
| n_f7ed35303081 | n_fb1637824fb5 | Jalan Sumatra | 189.4 | 79.4 | tidak |
| n_f821471220cd | n_940fa24c6cfa | Jalan Nursijan | 184.4 | 24.2 | tidak |
| n_f821471220cd | n_eb4aeed22907 | Jalan Nursijan | 0.4 | 30.7 | tidak |
| n_f821471220cd | n_f212032e2d06 | Jalan Abdul Sukur | 97.7 | 67.3 | tidak |
| n_f87fcb587383 | n_2c8615b3c3b5 | Jalan Cibuntut Dalam | 25.0 | 202.7 | tidak |
| n_f87fcb587383 | n_670e2a03ac80 | Jalan Van De Venter | 54.7 | 11.2 | tidak |
| n_f87fcb587383 | n_6e1edb39e8b3 | Jalan Van De Venter | 235.2 | 56.0 | tidak |
| n_f8883ce4f08c | n_d0abb2f91108 | Jalan Asia Afrika | 277.5 | 107.5 | tidak |
| n_f897c110e188 | n_7c33ae63b15c | Jalan Kautamaan Istri | 94.8 | 70.7 | tidak |
| n_f897c110e188 | n_88c9bc9cba34 | Jalan Otto Iskandardinata | 3.4 | 112.7 | tidak |
| n_f897c110e188 | n_a551d0e70edc | Jalan Otto Iskandardinata | 183.2 | 9.1 | tidak |
| n_f8a34e6ae3ac | n_2de895a04e89 | — | 254.3 | 6.5 | tidak |
| n_f8a34e6ae3ac | n_86933aaa14bd | — | 74.3 | 28.4 | tidak |
| n_f8f829a0de5b | n_98e22af2e322 | — | 7.3 | 40.3 | tidak |
| n_f97bb8155303 | n_0f69c7bea709 | Jalan Jendral Sudirman | 276.8 | 422.4 | tidak |
| n_f97bb8155303 | n_3bcac6976268 | Jalan Dulatip | 5.1 | 80.6 | tidak |
| n_f97bb8155303 | n_7d57eb0ed611 | Jalan Jendral Sudirman | 98.1 | 10.0 | tidak |
| n_f9895e229e73 | n_0c66ba30cc87 | Jalan Balonggede | 347.0 | 178.5 | tidak |
| n_f9895e229e73 | n_434680246852 | — | 93.0 | 42.0 | tidak |
| n_f9895e229e73 | n_a13259e3ec87 | Jalan Balonggede | 233.9 | 120.2 | tidak |
| n_fa018b3af72f | n_11bb6edf7447 | Jalan ABC | 279.9 | 21.2 | tidak |
| n_fa018b3af72f | n_a0e5df86bd25 | Jalan ABC | 89.4 | 108.6 | tidak |
| n_fa018b3af72f | n_d7929baae1e7 | Jalan Dr. Ir. Sukarno | 188.2 | 27.8 | tidak |
| n_fa12f8e3c3b8 | n_28e762b2c11c | Jalan Pecinan Lama | 25.8 | 33.8 | tidak |
| n_fa12f8e3c3b8 | n_8bb3ebaee830 | — | 125.7 | 61.8 | tidak |
| n_fa12f8e3c3b8 | n_953522e868cf | Gang Banceuy | 256.4 | 59.3 | tidak |
| n_faa7de0a4d5c | n_0f36a3c10ef9 | Jalan ABC | 299.7 | 8.8 | tidak |
| n_faa7de0a4d5c | n_3e56482150af | Jalan ABC | 112.2 | 15.2 | tidak |
| n_faa7de0a4d5c | n_f64a33040dc0 | — | 1.9 | 126.9 | tidak |
| n_faaaf131caa3 | n_30ff7b97e226 | Jalan Naripan | 100.2 | 21.5 | tidak |
| n_faaaf131caa3 | n_5df9e76ce4e6 | Jalan Naripan | 280.0 | 12.8 | tidak |
| n_faaaf131caa3 | n_aa8a71e65354 | Jalan Markoni | 8.4 | 115.2 | tidak |
| n_faeaca3c522c | n_edc31b02e5e4 | Jalan Jati | 281.8 | 140.1 | tidak |
| n_fb1637824fb5 | n_0e4f2d6f474d | Jalan Sumatra | 190.2 | 26.1 | tidak |
| n_fb1637824fb5 | n_77aa838ee730 | Jalan Rakata | 103.8 | 496.0 | tidak |
| n_fb1637824fb5 | n_f7ed35303081 | Jalan Sumatra | 9.4 | 79.4 | tidak |
| n_fb1e0537277d | n_5c15bf36c02e | Jalan Dewi Sartika | 5.7 | 68.9 | tidak |
| n_fb1e0537277d | n_637dd7315919 | Jalan Simpang | 275.3 | 65.2 | tidak |
| n_fb1e0537277d | n_7f933464411a | Jalan Dewi Sartika | 192.2 | 19.7 | tidak |
| n_fb82a8642071 | n_24f945fab589 | Jalan Banceuy | 6.8 | 17.6 | tidak |
| n_fb82a8642071 | n_548df1d953f0 | Jalan Asia Afrika | 97.3 | 49.2 | tidak |
| n_fb82a8642071 | n_df0e33cd7eee | Jalan Asia Afrika | 276.3 | 58.5 | tidak |
| n_fba3fc4afdb0 | n_ac1c7806d05c | — | 276.0 | 69.8 | tidak |
| n_fba3fc4afdb0 | n_c57a28266702 | — | 88.6 | 73.0 | tidak |
| n_fba3fc4afdb0 | n_db8559bdd45a | — | 359.8 | 35.8 | tidak |
| n_fbaec23944eb | n_56ad45e6e9c1 | — | 179.9 | 34.2 | tidak |
| n_fbaec23944eb | n_a45f42fc580f | — | 5.5 | 6.0 | tidak |
| n_fbdfc0644c16 | n_93b74013c96f | Jalan Haji Sarif | 99.7 | 64.7 | tidak |
| n_fbdfc0644c16 | n_b2a8ee6ace2c | Jalan Haji Sarif | 272.9 | 48.2 | tidak |
| n_fbdfc0644c16 | n_c2f83ebb08b7 | — | 14.2 | 72.6 | tidak |
| n_fc115b7def5d | n_ce1889b8d2dc | — | 191.1 | 43.1 | tidak |
| n_fc115b7def5d | n_ce1889b8d2dc | — | 191.1 | 64.9 | tidak |
| n_fc115b7def5d | n_d3808438c63a | — | 280.0 | 18.1 | tidak |
| n_fcf9fa2321e1 | n_bdbb93f5186a | — | 200.6 | 142.5 | tidak |
| n_fcf9fa2321e1 | n_c4d8477d801b | — | 4.7 | 12.0 | tidak |
| n_fd38e7184c7e | n_4d0f3290ee27 | Gang Awi Wulung | 181.6 | 24.9 | tidak |
| n_fd38e7184c7e | n_bcdaf9538801 | Gang Awi Wulung | 276.3 | 77.9 | tidak |
| n_fd38e7184c7e | n_dcffdee10c0a | Gang Awi Wulung | 97.3 | 36.6 | tidak |
| n_fd38e7184c7e | n_ed629100205e | — | 9.9 | 75.0 | tidak |
| n_fe7ac346b985 | n_106f4d0d4e17 | Jalan Asia Afrika | 277.7 | 17.4 | tidak |
| n_fe7ac346b985 | n_78856132fcda | Jalan Asia Afrika | 97.2 | 18.2 | tidak |
| n_fe7ac346b985 | n_ba39394ba6e0 | Jalan Homan | 187.3 | 147.0 | tidak |
| n_fe9e01cded63 | n_4de1bc72b70c | — | 186.8 | 9.8 | tidak |
| n_fe9e01cded63 | n_c1a8a90afcda | — | 6.8 | 11.5 | tidak |
| n_feb087253d7a | n_2462e09743ab | — | 197.3 | 10.2 | tidak |
| n_fec89235493a | n_26bbc027600f | Jalan Suniaraja | 83.9 | 12.8 | tidak |
| n_fec89235493a | n_7d3c0818a821 | Jalan Suniaraja | 263.9 | 11.3 | tidak |
| n_ffe043200a0a | n_38abcfd28c4b | Jalan Bapa Supi | 9.5 | 60.9 | tidak |
| n_ffe043200a0a | n_98d4d836d0cf | Jalan Bapa Supi | 191.8 | 29.6 | tidak |

## Pasangan ruas keluar dengan selisih bearing <45°

Daftar berikut menerapkan pemeriksaan pasangan yang diminta. Ini pemeriksaan ringkas; validasi penuh ADR-01 juga bergantung pada bearing awal yang dapat dicapai di setiap level.

| Simpul | Koordinat | Jalan/ruas A (bearing) | Jalan/ruas B (bearing) | Selisih |
|---|---|---|---|---:|
| n_a133f47260c5 | [107.6020741, -6.9257481] | 337483607 (15.8°) | 1090382472 (50.4°) | 34.7° |
| n_3a3cb97c9deb | [107.6021253, -6.9212565] | Jalan Dulatip (8.2°) | 994491257 (343.9°) | 24.4° |
| n_bc96bd0829d6 | [107.6025257, -6.9153453] | 554808723 (193.5°) | 906144270 (167.2°) | 26.3° |
| n_028920be1699 | [107.6042773, -6.9184683] | Jalan Otto Iskandardinata (11.6°) | Jalan Otto Iskandardinata (355.6°) | 16.0° |
| n_f109f70939f8 | [107.6044137, -6.9168437] | Jalan Otto Iskandardinata (182.9°) | Jalan Otto Iskandardinata (191.7°) | 8.7° |
| n_ef7360d8bafe | [107.6045857, -6.9254929] | 994833766 (286.8°) | Jalan Kautamaan Istri (245.8°) | 41.0° |
| n_4981ec5d96a0 | [107.6056539, -6.9263590] | 555357469 (305.0°) | 893423551 (275.4°) | 29.6° |
| n_54b7ed91430e | [107.6065203, -6.9224203] | Jalan Dalem Kaum (273.1°) | Jalan Dewi Sartika (280.8°) | 7.6° |
| n_9fa95a4b0ab4 | [107.6065589, -6.9257695] | 1271504072 (120.3°) | Jalan Kautamaan Istri (95.7°) | 24.6° |
| n_5ed10fea9711 | [107.6068839, -6.9182511] | 1227261927 (95.2°) | Gang Cikapundung (95.2°) | 0.0° |
| n_a58a42f4304d | [107.6070224, -6.9209145] | 1270857711 (146.7°) | 1270857711 (189.8°) | 43.1° |
| n_2e2c31f24c71 | [107.6070389, -6.9227917] | 583144776 (205.5°) | 87157378 (164.7°) | 40.8° |
| n_704bd1c235c8 | [107.6070939, -6.9182701] | 1227261927 (275.2°) | Gang Cikapundung (275.2°) | 0.0° |
| n_659bd7c6dc24 | [107.6071153, -6.9190859] | 87155716 (143.2°) | 1046036520 (183.3°) | 40.1° |
| n_b8a6e71c25ab | [107.6071950, -6.9211421] | Jalan Asia Afrika (111.7°) | Jalan Asia Afrika (98.6°) | 13.2° |
| n_4b41f3bdba9c | [107.6073939, -6.9155020] | Jalan Perintis Kemerdekaan (305.4°) | Jalan Suniaraja (275.3°) | 30.1° |
| n_1c7aaed04647 | [107.6075260, -6.9212730] | Jalan Alun-alun Timur (180.4°) | 1020623683 (177.8°) | 2.6° |
| n_1bb55efe20bf | [107.6075959, -6.9156165] | Jalan Suniaraja (299.7°) | Jalan Perintis Kemerdekaan (322.1°) | 22.3° |
| n_ef7fb74a817d | [107.6089088, -6.9203619] | Jalan Dr. Ir. Sukarno (6.8°) | 359307916 (6.8°) | 0.0° |
| n_d7929baae1e7 | [107.6089555, -6.9199736] | Jalan Dr. Ir. Sukarno (186.8°) | 359307916 (186.8°) | 0.0° |
| n_48b4194a2985 | [107.6093432, -6.9221140] | 619359820 (17.3°) | 1271436080 (347.4°) | 29.9° |
| n_ce52cc20b1af | [107.6095618, -6.9269940] | 1226056575 (28.1°) | Gang Haji Rais (349.0°) | 39.1° |
| n_ce1889b8d2dc | [107.6096217, -6.9222300] | 1271510587 (11.1°) | 619359820 (11.1°) | 0.0° |
| n_fc115b7def5d | [107.6096966, -6.9218498] | 1271510587 (191.1°) | 619359820 (191.1°) | 0.0° |
| n_19b40e4ae2dd | [107.6099129, -6.9209043] | Jalan Braga (7.1°) | 619326379 (7.1°) | 0.0° |
| n_ab462457b55c | [107.6099483, -6.9206209] | Jalan Braga (187.1°) | 619326379 (187.1°) | 0.0° |
| n_8a1c6a32603c | [107.6101600, -6.9175349] | 1227261928 (317.7°) | Jalan Morce (358.3°) | 40.5° |
| n_72b28a17b364 | [107.6102120, -6.9215095] | 619359817 (59.7°) | Jalan Asia Afrika (96.4°) | 36.7° |
| n_ca5c4be816b9 | [107.6102500, -6.9159284] | 619326389 (3.4°) | 619326389 (23.8°) | 20.4° |
| n_c3d7c3c376e5 | [107.6103561, -6.9154062] | 1362768508 (234.7°) | Jalan Tera (277.1°) | 42.5° |
| n_e7448b64f435 | [107.6106525, -6.9272140] | Gang Sasak Gantung IV (21.7°) | Gang Sasak Gantung V (3.2°) | 18.5° |
| n_c05670496767 | [107.6106731, -6.9268491] | Gang Sasak Gantung VI (348.8°) | Gang Sasak Gantung V (10.4°) | 21.7° |
| n_4636d9ded32a | [107.6109267, -6.9199897] | 619326378 (258.1°) | 995205982 (281.7°) | 23.7° |
| n_6fa1c862e311 | [107.6110652, -6.9203137] | 619326386 (354.6°) | 905692534 (12.5°) | 17.9° |
| n_424a2d5fafb9 | [107.6115077, -6.9155398] | 1227434126 (97.2°) | Jalan Tera (97.2°) | 0.0° |
| n_b845703898d7 | [107.6117075, -6.9155649] | 1227434126 (277.2°) | Jalan Tera (277.2°) | 0.0° |
| n_d7bc72a8583d | [107.6118582, -6.9200469] | Jalan Naripan (100.1°) | 619321473 (64.7°) | 35.4° |
| n_a64d0362fde7 | [107.6118990, -6.9174826] | Jalan Lembong (112.7°) | 317742825 (148.1°) | 35.4° |
| n_704500ff53a9 | [107.6122323, -6.9165239] | 1052889136 (12.8°) | 1502417063 (12.8°) | 0.0° |
| n_2a9434077e1e | [107.6122484, -6.9176470] | 1224808677 (119.0°) | Jalan Lembong (119.0°) | 0.0° |
| n_f427da47ad58 | [107.6123223, -6.9161293] | 1052889136 (192.8°) | 1502417063 (192.8°) | 0.0° |
| n_bdacf75cdc83 | [107.6123500, -6.9187930] | Jalan Tamblong (358.1°) | Jalan Tamblong (22.0°) | 23.9° |
| n_add52d27f796 | [107.6123629, -6.9177100] | 1224808677 (299.0°) | Jalan Lembong (299.0°) | 0.0° |
| n_4b580076ac4c | [107.6123840, -6.9238230] | Gang Durahman (100.4°) | 555357477 (100.5°) | 0.0° |
| n_d6556de204d1 | [107.6127442, -6.9157075] | Jalan Tera (278.1°) | 619321465 (251.5°) | 26.6° |
| n_c624cc7fa7e8 | [107.6127832, -6.9219762] | 555357479 (98.7°) | 995230849 (98.7°) | 0.0° |
| n_27456302df50 | [107.6129850, -6.9220069] | 555357479 (278.7°) | 995230849 (278.7°) | 0.0° |
| n_33514e2ff448 | [107.6130835, -6.9239509] | Gang Durahman (280.4°) | Gang Durahman (279.9°) | 0.6° |
| n_e7bb6294081a | [107.6131443, -6.9269688] | Jalan Lengkong Besar (180.9°) | Jalan Cikawao (144.8°) | 36.0° |
| n_f2946ea912c6 | [107.6133877, -6.9176597] | 1312775520 (259.7°) | Jalan Sumatra (243.0°) | 16.6° |
| n_f87fcb587383 | [107.6142166, -6.9182501] | Jalan Cibuntut Dalam (25.0°) | Jalan Van De Venter (54.7°) | 29.7° |
| n_2c8615b3c3b5 | [107.6147998, -6.9170088] | Jalan Cibuntut (173.5°) | Jalan Cibuntut Dalam (205.0°) | 31.5° |
| n_f1e26b3b0ac8 | [107.6148021, -6.9206115] | Jalan Naripan (280.5°) | 1054589052 (320.2°) | 39.7° |
| n_df27e04577b5 | [107.6153517, -6.9242897] | Gang Ardisasmita (309.0°) | Jalan Ardisasmita (267.1°) | 41.9° |

## Kandidat konflik toleransi ADR-01

Pemeriksaan konservatif untuk semua arah utama (0°, 90°, 180°, 270°): simpul dicantumkan jika lebih dari satu ruas berada dalam ±45° dari arah uji.

| Simpul | Koordinat | Bearing yang diuji | Ruas dalam toleransi ±45° |
|---|---|---:|---|
| n_650427c66848 | [107.6020970, -6.9215452] | 0° | 1108444178 (318.7°)<br>Jalan Dulatip (4.3°) |
| n_3a3cb97c9deb | [107.6021253, -6.9212565] | 0° | Jalan Dulatip (8.2°)<br>994491257 (343.9°) |
| n_e209e6c56de3 | [107.6024318, -6.9254545] | 270° | Gang Awi Wulung (285.6°)<br>1090382472 (230.4°) |
| n_bc96bd0829d6 | [107.6025257, -6.9153453] | 180° | 554808723 (193.5°)<br>906144270 (167.2°) |
| n_028920be1699 | [107.6042773, -6.9184683] | 0° | Jalan Otto Iskandardinata (11.6°)<br>Jalan Otto Iskandardinata (355.6°) |
| n_f109f70939f8 | [107.6044137, -6.9168437] | 180° | Jalan Otto Iskandardinata (182.9°)<br>Jalan Otto Iskandardinata (191.7°) |
| n_ef7360d8bafe | [107.6045857, -6.9254929] | 270° | 994833766 (286.8°)<br>Jalan Kautamaan Istri (245.8°) |
| n_4981ec5d96a0 | [107.6056539, -6.9263590] | 270° | 555357469 (305.0°)<br>893423551 (275.4°) |
| n_54b7ed91430e | [107.6065203, -6.9224203] | 270° | Jalan Dalem Kaum (273.1°)<br>Jalan Dewi Sartika (280.8°) |
| n_9fa95a4b0ab4 | [107.6065589, -6.9257695] | 90° | 1271504072 (120.3°)<br>Jalan Kautamaan Istri (95.7°) |
| n_5ed10fea9711 | [107.6068839, -6.9182511] | 90° | 1227261927 (95.2°)<br>Gang Cikapundung (95.2°) |
| n_a58a42f4304d | [107.6070224, -6.9209145] | 180° | 1270857711 (146.7°)<br>1270857711 (189.8°) |
| n_2e2c31f24c71 | [107.6070389, -6.9227917] | 180° | 583144776 (205.5°)<br>87157378 (164.7°) |
| n_704bd1c235c8 | [107.6070939, -6.9182701] | 270° | 1227261927 (275.2°)<br>Gang Cikapundung (275.2°) |
| n_659bd7c6dc24 | [107.6071153, -6.9190859] | 180° | 87155716 (143.2°)<br>1046036520 (183.3°) |
| n_b8a6e71c25ab | [107.6071950, -6.9211421] | 90° | Jalan Asia Afrika (111.7°)<br>Jalan Asia Afrika (98.6°) |
| n_4b41f3bdba9c | [107.6073939, -6.9155020] | 270° | Jalan Perintis Kemerdekaan (305.4°)<br>Jalan Suniaraja (275.3°) |
| n_1c7aaed04647 | [107.6075260, -6.9212730] | 180° | Jalan Alun-alun Timur (180.4°)<br>1020623683 (177.8°) |
| n_ef7fb74a817d | [107.6089088, -6.9203619] | 0° | Jalan Dr. Ir. Sukarno (6.8°)<br>359307916 (6.8°) |
| n_d7929baae1e7 | [107.6089555, -6.9199736] | 180° | Jalan Dr. Ir. Sukarno (186.8°)<br>359307916 (186.8°) |
| n_57e476f9bafe | [107.6089865, -6.9159412] | 180° | Jalan Lembong (137.8°)<br>Jalan Braga (197.5°) |
| n_48b4194a2985 | [107.6093432, -6.9221140] | 0° | 619359820 (17.3°)<br>1271436080 (347.4°) |
| n_7b342a76379e | [107.6094184, -6.9255112] | 180° | 687382307 (205.6°)<br>Jalan Cakradireja (142.5°) |
| n_ce52cc20b1af | [107.6095618, -6.9269940] | 0° | 1226056575 (28.1°)<br>Gang Haji Rais (349.0°) |
| n_ce1889b8d2dc | [107.6096217, -6.9222300] | 0° | 1271510587 (11.1°)<br>619359820 (11.1°) |
| n_fc115b7def5d | [107.6096966, -6.9218498] | 180° | 1271510587 (191.1°)<br>619359820 (191.1°) |
| n_19b40e4ae2dd | [107.6099129, -6.9209043] | 0° | Jalan Braga (7.1°)<br>619326379 (7.1°) |
| n_ab462457b55c | [107.6099483, -6.9206209] | 180° | Jalan Braga (187.1°)<br>619326379 (187.1°) |
| n_8a1c6a32603c | [107.6101600, -6.9175349] | 0° | 1227261928 (317.7°)<br>Jalan Morce (358.3°) |
| n_72b28a17b364 | [107.6102120, -6.9215095] | 90° | 619359817 (59.7°)<br>Jalan Asia Afrika (96.4°) |
| n_ca5c4be816b9 | [107.6102500, -6.9159284] | 0° | 619326389 (3.4°)<br>619326389 (23.8°) |
| n_c3d7c3c376e5 | [107.6103561, -6.9154062] | 270° | 1362768508 (234.7°)<br>Jalan Tera (277.1°) |
| n_e7448b64f435 | [107.6106525, -6.9272140] | 0° | Gang Sasak Gantung IV (21.7°)<br>Gang Sasak Gantung V (3.2°) |
| n_c05670496767 | [107.6106731, -6.9268491] | 0° | Gang Sasak Gantung VI (348.8°)<br>Gang Sasak Gantung V (10.4°) |
| n_4636d9ded32a | [107.6109267, -6.9199897] | 270° | 619326378 (258.1°)<br>995205982 (281.7°) |
| n_6fa1c862e311 | [107.6110652, -6.9203137] | 0° | 619326386 (354.6°)<br>905692534 (12.5°) |
| n_424a2d5fafb9 | [107.6115077, -6.9155398] | 90° | 1227434126 (97.2°)<br>Jalan Tera (97.2°) |
| n_b845703898d7 | [107.6117075, -6.9155649] | 270° | 1227434126 (277.2°)<br>Jalan Tera (277.2°) |
| n_d7bc72a8583d | [107.6118582, -6.9200469] | 90° | Jalan Naripan (100.1°)<br>619321473 (64.7°) |
| n_704500ff53a9 | [107.6122323, -6.9165239] | 0° | 1052889136 (12.8°)<br>1502417063 (12.8°) |
| n_2a9434077e1e | [107.6122484, -6.9176470] | 90° | 1224808677 (119.0°)<br>Jalan Lembong (119.0°) |
| n_f427da47ad58 | [107.6123223, -6.9161293] | 180° | 1052889136 (192.8°)<br>1502417063 (192.8°) |
| n_bdacf75cdc83 | [107.6123500, -6.9187930] | 0° | Jalan Tamblong (358.1°)<br>Jalan Tamblong (22.0°) |
| n_add52d27f796 | [107.6123629, -6.9177100] | 270° | 1224808677 (299.0°)<br>Jalan Lembong (299.0°) |
| n_4b580076ac4c | [107.6123840, -6.9238230] | 90° | Gang Durahman (100.4°)<br>555357477 (100.5°) |
| n_d6556de204d1 | [107.6127442, -6.9157075] | 270° | Jalan Tera (278.1°)<br>619321465 (251.5°) |
| n_9e68a83b8077 | [107.6127815, -6.9179662] | 90° | Jalan Veteran (119.5°)<br>Jalan Sumatra (63.0°) |
| n_9e68a83b8077 | [107.6127815, -6.9179662] | 270° | Jalan Tamblong (226.1°)<br>Jalan Lembong (301.7°) |
| n_c624cc7fa7e8 | [107.6127832, -6.9219762] | 90° | 555357479 (98.7°)<br>995230849 (98.7°) |
| n_27456302df50 | [107.6129850, -6.9220069] | 270° | 555357479 (278.7°)<br>995230849 (278.7°) |
| n_33514e2ff448 | [107.6130835, -6.9239509] | 270° | Gang Durahman (280.4°)<br>Gang Durahman (279.9°) |
| n_e7bb6294081a | [107.6131443, -6.9269688] | 180° | Jalan Lengkong Besar (180.9°)<br>Jalan Cikawao (144.8°) |
| n_f2946ea912c6 | [107.6133877, -6.9176597] | 270° | 1312775520 (259.7°)<br>Jalan Sumatra (243.0°) |
| n_6e1edb39e8b3 | [107.6138001, -6.9185374] | 90° | Jalan Veteran (117.6°)<br>Jalan Van De Venter (55.2°) |
| n_af7e01c43c3c | [107.6140705, -6.9197406] | 180° | Jalan Saad (196.4°)<br>1054589052 (140.2°) |
| n_670e2a03ac80 | [107.6142990, -6.9181921] | 90° | 555595964 (122.1°)<br>Jalan Van De Venter (54.7°) |
| n_f55dcddc2539 | [107.6143274, -6.9220013] | 90° | 1074477680 (45.9°)<br>Jalan Asia Afrika (97.7°) |
| n_e53fabf2357e | [107.6146641, -6.9179353] | 90° | Jalan Buton (123.7°)<br>Jalan Van De Venter (52.3°) |
| n_2c8615b3c3b5 | [107.6147998, -6.9170088] | 180° | Jalan Cibuntut (173.5°)<br>Jalan Cibuntut Dalam (205.0°) |
| n_df27e04577b5 | [107.6153517, -6.9242897] | 270° | Gang Ardisasmita (309.0°)<br>Jalan Ardisasmita (267.1°) |
