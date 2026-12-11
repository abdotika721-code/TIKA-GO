import React, { useState } from 'react';
import { SafeAreaView, View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert, Linking } from 'react-native';

const ORANGE = '#F47B20';
export default function App() {
  const [tab, setTab] = useState('العميل');
  const [phone, setPhone] = useState('');
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [notes, setNotes] = useState('');
  const [orders, setOrders] = useState([]);
  const addOrder = () => {
    if (!phone.trim() || !pickup.trim() || !dropoff.trim()) {
      Alert.alert('بيانات ناقصة', 'اكتب رقم الهاتف ومكان الاستلام والتسليم.'); return;
    }
    setOrders([{ id: String(Date.now()), phone, pickup, dropoff, notes, status: 'طلب جديد' }, ...orders]);
    setPhone(''); setPickup(''); setDropoff(''); setNotes('');
    Alert.alert('تم تسجيل الطلب', 'الطلب محفوظ على هذا الجهاز كتجربة أولية.');
  };
  const updateStatus = (id, status) => setOrders(orders.map(o => o.id === id ? { ...o, status } : o));
  return (
    <SafeAreaView style={s.safe}>
      <View style={s.header}><Text style={s.logo}>TIKA <Text style={{color:'#fff'}}>GO</Text></Text><Text style={s.subtitle}>خليك مطمّن، طلبك في الطريق</Text></View>
      <View style={s.tabs}>{['العميل','المندوب','الإدارة'].map(t => <TouchableOpacity key={t} onPress={() => setTab(t)} style={[s.tab, tab===t && s.active]}><Text style={[s.tabText, tab===t && {color:'#fff'}]}>{t}</Text></TouchableOpacity>)}</View>
      <ScrollView contentContainerStyle={s.content}>
        {tab === 'العميل' ? <>
          <Text style={s.heading}>اطلب توصيلك بسهولة</Text>
          <Text style={s.label}>رقم موبايل العميل</Text><TextInput style={s.input} value={phone} onChangeText={setPhone} keyboardType="phone-pad" placeholder="01xxxxxxxxx" />
          <Text style={s.label}>مكان الاستلام</Text><TextInput style={s.input} value={pickup} onChangeText={setPickup} placeholder="اكتب عنوان الاستلام" />
          <Text style={s.label}>مكان التسليم</Text><TextInput style={s.input} value={dropoff} onChangeText={setDropoff} placeholder="اكتب عنوان التسليم" />
          <Text style={s.label}>ملاحظات إضافية</Text><TextInput style={[s.input,{height:80}]} value={notes} onChangeText={setNotes} multiline placeholder="أي تفاصيل تساعد المندوب" />
          <TouchableOpacity style={s.button} onPress={addOrder}><Text style={s.buttonText}>إرسال طلب التوصيل</Text></TouchableOpacity>
        </> : <>
          <Text style={s.heading}>{tab === 'المندوب' ? 'طلبات المندوب' : 'لوحة الإدارة'}</Text>
          {orders.length === 0 ? <Text style={s.empty}>لا توجد طلبات حتى الآن.</Text> : orders.map(o => <View key={o.id} style={s.order}><Text style={s.orderTitle}>طلب رقم {o.id.slice(-5)}</Text><Text>الهاتف: {o.phone}</Text><Text>الاستلام: {o.pickup}</Text><Text>التسليم: {o.dropoff}</Text><Text>ملاحظات: {o.notes || 'لا يوجد'}</Text><Text style={s.status}>الحالة: {o.status}</Text><TouchableOpacity style={s.smallButton} onPress={() => Linking.openURL(`tel:${o.phone}`)}><Text style={s.buttonText}>اتصال بالعميل</Text></TouchableOpacity><TouchableOpacity style={s.smallButton} onPress={() => updateStatus(o.id, 'جاري التوصيل')}><Text style={s.buttonText}>تحديث الحالة: جاري التوصيل</Text></TouchableOpacity><TouchableOpacity style={s.smallButton} onPress={() => updateStatus(o.id, 'تم التسليم')}><Text style={s.buttonText}>تم التسليم</Text></TouchableOpacity></View>)}
        </>}
        <Text style={s.note}>نسخة تجريبية: الطلبات محفوظة داخل ذاكرة التطبيق على نفس الجهاز فقط. يلزم ربط قاعدة بيانات وخدمات خلفية وإشعارات وخرائط قبل التشغيل الفعلي.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}
const s = StyleSheet.create({safe:{flex:1,backgroundColor:'#FFF8F1'},header:{backgroundColor:ORANGE,padding:22,alignItems:'center'},logo:{fontSize:32,fontWeight:'900',color:'#fff'},subtitle:{color:'#fff',marginTop:5},tabs:{flexDirection:'row',justifyContent:'space-around',padding:10,backgroundColor:'#fff'},tab:{paddingVertical:10,paddingHorizontal:18,borderRadius:20},active:{backgroundColor:ORANGE},tabText:{fontWeight:'700',color:'#333'},content:{padding:18},heading:{fontSize:22,fontWeight:'bold',textAlign:'right',marginBottom:18,color:'#222'},label:{textAlign:'right',fontWeight:'700',marginBottom:6,marginTop:10,color:'#333'},input:{backgroundColor:'#fff',borderWidth:1,borderColor:'#E8D8CA',borderRadius:10,padding:12,textAlign:'right',fontSize:16},button:{backgroundColor:ORANGE,padding:15,borderRadius:12,alignItems:'center',marginTop:18},buttonText:{color:'#fff',fontWeight:'bold'},empty:{textAlign:'center',color:'#777',padding:30},order:{backgroundColor:'#fff',padding:14,borderRadius:12,marginBottom:14,borderWidth:1,borderColor:'#F0DDCE'},orderTitle:{fontWeight:'bold',fontSize:17,textAlign:'right',marginBottom:8},status:{color:ORANGE,fontWeight:'bold',textAlign:'right',marginTop:8},smallButton:{backgroundColor:ORANGE,padding:10,borderRadius:8,alignItems:'center',marginTop:8},note:{color:'#777',fontSize:12,textAlign:'center',lineHeight:19,marginTop:22}}
);
