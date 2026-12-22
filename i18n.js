/* Đa ngôn ngữ: vi (gốc) + en trong file này; ngôn ngữ khác đăng ký qua I18N.register (xem i18n-ru.js, i18n-ko.js).
   Thiếu khoá → rơi về tiếng Anh rồi tiếng Việt. */
(function () {
'use strict';
var LANGS = [{ id: 'vi', code: 'VI', flag: '🇻🇳', name: 'Tiếng Việt', loc: 'vi-VN' }, { id: 'en', code: 'EN', flag: '🇬🇧', name: 'English', loc: 'en-US' }];
var D = {
vi: {
  'cat.all': 'Tất cả', 'cat.hotel': 'Khách sạn', 'cat.food': 'Nhà hàng', 'cat.cafe': 'Cà phê', 'cat.fun': 'Vui chơi', 'cat.beach': 'Bãi biển', 'cat.rent': 'Thuê xe', 'cat.util': 'Tiện ích',
  'cat1.all': 'Địa điểm', 'cat1.hotel': 'Khách sạn', 'cat1.food': 'Nhà hàng', 'cat1.cafe': 'Cà phê', 'cat1.fun': 'Vui chơi', 'cat1.beach': 'Bãi biển', 'cat1.rent': 'Thuê xe', 'cat1.util': 'Tiện ích',
  'doc.title': 'Khám phá Phú Quốc – Địa điểm, du lịch và bản đồ',
  'd.phone': 'Điện thoại', 'd.web': 'Trang web', 'more.res': 'Xem thêm kết quả', 't.hotel': 'Khách sạn', 't.guesthouse': 'Nhà nghỉ', 't.hostel': 'Hostel', 't.motel': 'Motel', 't.apartment': 'Căn hộ', 't.bungalow': 'Bungalow', 't.camp': 'Khu cắm trại', 't.resort': 'Khu nghỉ dưỡng', 't.restaurant': 'Nhà hàng', 't.fastfood': 'Đồ ăn nhanh', 't.foodcourt': 'Khu ẩm thực', 't.market': 'Chợ', 't.cafe': 'Quán cà phê', 't.bar': 'Quán bar', 't.icecream': 'Quán kem', 't.sight': 'Điểm tham quan', 't.viewpoint': 'Điểm ngắm cảnh', 't.museum': 'Bảo tàng', 't.themepark': 'Công viên chủ đề', 't.zoo': 'Vườn thú', 't.aquarium': 'Thuỷ cung', 't.temple': 'Đền, chùa, nhà thờ', 't.nightclub': 'Vũ trường', 't.cinema': 'Rạp phim', 't.waterpark': 'Công viên nước', 't.park': 'Công viên', 't.golf': 'Sân golf', 't.massage': 'Massage', 't.beach': 'Bãi biển', 't.carrental': 'Thuê ô tô', 't.motorental': 'Thuê xe máy', 't.bikerental': 'Thuê xe đạp', 't.rental': 'Cho thuê đồ', 't.hospital': 'Bệnh viện', 't.clinic': 'Phòng khám', 't.pharmacy': 'Nhà thuốc', 't.atm': 'ATM', 't.bank': 'Ngân hàng', 't.exchange': 'Đổi ngoại tệ', 't.fuel': 'Trạm xăng', 't.police': 'Công an', 't.post': 'Bưu điện', 't.ferry': 'Bến tàu, phà', 't.bus': 'Bến xe', 't.supermarket': 'Siêu thị', 't.convenience': 'Cửa hàng tiện lợi', 't.mall': 'Trung tâm thương mại', 't.travel': 'Đại lý du lịch', 't.airport': 'Sân bay', 'c.mind': 'Bạn đang nghĩ gì về Phú Quốc?', 'c.create': 'Tạo bài viết', 'c.photo1': 'Ảnh', 'c.place1': 'Địa điểm', 'c.addphoto': 'Thêm ảnh vào bài viết', 'c.cm': 'Bình luận', 'c.ncm': '{n} bình luận', 'c.ncm.1': '1 bình luận', 'c.reply': 'Trả lời', 'c.delc': 'Xoá', 'c.wcm': 'Viết bình luận…', 'c.nocm': 'Chưa có bình luận.', 'c.replying': 'Đang trả lời {x}', 'c.logincm': 'Đăng nhập để bình luận', 'c.cwait': 'Bạn bình luận hơi nhanh, chờ vài giây nhé.', 'c.coff': 'Bình luận đang được chuẩn bị.', 'doc.desc': 'Khám phá địa điểm nổi bật, nhà hàng, bãi biển, cẩm nang du lịch và bản đồ số Đặc khu Phú Quốc.',
  'doc.map': 'Bản đồ số dịch vụ', 'doc.search': 'Tìm kiếm', 'doc.home': 'Trang chủ', 'doc.me': 'Cá nhân', 'doc.news': 'Tin tức & bài viết',
  'brand': 'KHÁM PHÁ PHÚ QUỐC', 'brand.name': 'Khám phá Phú Quốc',
  'map.aria': 'Bản đồ Đặc khu Phú Quốc', 'search.open': 'Mở tìm kiếm', 'search.ph': 'Tìm khách sạn, nhà hàng, bãi biển…', 'chips.aria': 'Danh mục dịch vụ',
  'locate': 'Vị trí của tôi', 'zin': 'Phóng to', 'zout': 'Thu nhỏ', 'grab': 'Kéo để mở rộng hoặc thu gọn',
  'search.kicker': 'Bạn muốn khám phá điều gì?', 'search.input': 'Tìm địa điểm, dịch vụ, khu vực…', 'search.input.aria': 'Tìm kiếm địa điểm', 'search.clear': 'Xoá từ khoá',
  'filter.cat': 'Lọc theo danh mục', 'distance': 'Khoảng cách', 'any': 'Mọi nơi',
  'nav.home': 'Trang chủ', 'nav.map': 'Bản đồ', 'nav.search': 'Tìm kiếm', 'nav.me': 'Cá nhân', 'nav.aria': 'Điều hướng chính',
  'nav.meUser': 'Cá nhân, {p}', 'nav.meIn': 'Cá nhân, đăng nhập',
  'back': 'Quay lại', 'home': 'Trang chủ',
  'news.kicker': 'TIN TỨC & CẨM NANG', 'news.h1': 'Chuyện trên đảo', 'news.filter': 'Lọc bài viết',
  'news.kind.news': 'Tin tức', 'news.kind.guide': 'Cẩm nang', 'news.kind.itin': 'Lịch trình', 'news.all': 'Tất cả',
  'news.nodate': 'Chưa rõ ngày đăng', 'news.langen': 'Tiếng Anh', 'news.langvi': 'Tiếng Việt', 'news.illus': 'Ảnh minh họa: {x}',
  'news.sub': 'Tin báo chí và cẩm nang du lịch Phú Quốc. Tin mới nhất trong kho: {d}. Ảnh đi kèm chỉ mang tính minh họa. Giá, giờ và lịch trình có thể đã thay đổi, hãy kiểm tra ở bài gốc.',
  'news.note': 'Nội dung thuộc về các trang báo và đơn vị đã nêu. Ứng dụng chỉ dẫn link, không sao chép bài viết.',
  'hero.a': 'Nhìn từ trên cao', 'hero.b': 'trăm sắc biển', 'hero.ai': 'Ảnh minh hoạ (AI)', 'hero.alt': 'Ảnh minh hoạ quần đảo nhìn từ trên cao',
  'me.kicker': 'CÁ NHÂN', 'priv.sum': 'Quyền riêng tư và dữ liệu',
  'priv.1': 'Khi đăng nhập bằng Google (dịch vụ Firebase Authentication), chúng tôi nhận tên và email của bạn để tạo tài khoản. Chúng tôi không dùng thông tin này để quảng cáo hay chia sẻ cho bên thứ ba.',
  'priv.2': 'Danh sách đã lưu nằm trên thiết bị của bạn (localStorage). Khi bạn đăng nhập, danh sách được lưu thêm vào tài khoản (Google Firestore) để đồng bộ giữa các máy; chỉ bạn đọc được.',
  'priv.3': 'Vị trí của bạn chỉ được hỏi khi bấm nút định vị và không được lưu lại. Thông tin địa điểm lấy từ OpenStreetMap.',
  'ga.title': 'Thống kê truy cập', 'ga.msg': 'Cho phép Google Analytics đếm lượt xem ẩn danh để chúng tôi cải thiện ứng dụng? Công cụ này dùng cookie.', 'ga.yes': 'Đồng ý', 'ga.no': 'Từ chối', 'ga.toggle': 'Cho phép thống kê truy cập (Google Analytics)', 'priv.5': 'Nếu bạn đồng ý, Google Analytics dùng cookie để thu thập số liệu sử dụng: trang đã xem, từ khoá tìm kiếm, ngôn ngữ, loại thiết bị, khu vực ước tính. Chúng tôi không gửi số điện thoại. Bạn có thể tắt bất cứ lúc nào trong tab Cá nhân.', 'priv.4': 'Hỗ trợ hoặc yêu cầu xoá dữ liệu: gửi vấn đề tại <a href="https://github.com/lawson-ng/phuquoc-map/issues" target="_blank" rel="noopener">trang góp ý của dự án</a>.',
  'lang.t': 'Ngôn ngữ', 'lang.switch': 'Đổi ngôn ngữ', 'lang.cur': 'Ngôn ngữ hiện tại: {n}',
  'detail.aria': 'Chi tiết địa điểm',
  'areaPhoto': 'Ảnh khu vực', 'areaAlt': ' (ảnh khu vực)',
  'from.real': 'từ vị trí của bạn', 'from.center': 'từ trung tâm Dương Đông',
  'geo.no': 'Trình duyệt không hỗ trợ định vị', 'geo.out': 'Bạn đang ngoài đảo Phú Quốc, khoảng cách tính từ vị trí hiện tại của bạn', 'geo.deny': 'Chưa có quyền vị trí, đang dùng trung tâm Dương Đông',
  'places': '{n} địa điểm', 'nplaces': '{n} nơi',
  'more': 'Xem chi tiết', 'directions': 'Chỉ đường',
  'near.you': 'Gần bạn', 'near.center': 'Quanh trung tâm Dương Đông', 'near.all': 'Mọi danh mục',
  'results': '{n} kết quả', 'results.1': '1 kết quả', 'within': 'Trong {x}', 'clearf': 'Xoá bộ lọc', 'sort': 'Sắp xếp: gần nhất · {f}',
  'empty.t': 'Chưa có địa điểm phù hợp', 'empty.d': 'Thử tìm “hải sản”, “Bãi Sao” hoặc nới rộng khoảng cách.',
  'recent': 'Đã xem gần đây', 'clearall': 'Xoá tất cả', 'del.aria': 'Xoá {t} khỏi danh sách', 'sug.t': 'Gợi ý để bắt đầu', 'cats.t': 'Danh mục',
  'call': 'Gọi điện', 
  'home.hero1': 'Khám phá<br>Phú Quốc', 'home.hero.sub': 'Đi đâu, ăn gì, chơi gì tại đảo ngọc?', 'home.hero.alt': 'Bãi Sao, Phú Quốc', 'home.map': 'Khám phá trên bản đồ',
  'photo.by': 'Ảnh: {x}', 'qc.hotel': 'Lưu trú', 'qc.food': 'Ăn uống', 'qc.beach': 'Bãi biển', 'qc.fun': 'Vui chơi',
  'home.feat': 'Điểm đến nổi bật', 'seeall': 'Xem tất cả',
  'home.areas': 'Chọn một góc đảo', 'home.areas.sub': 'Xem địa điểm theo khu vực',
  'home.itin': 'Lịch trình gợi ý', 'home.itin.sub': 'Cách ghép địa điểm theo khu vực, chưa tính giờ mở cửa và thời gian di chuyển',
  'home.news': 'Tin tức & cẩm nang', 'home.more': 'Khám phá thêm', 'home.more.sub': 'Dịch vụ tiện ích và khu vực khác', 'home.center': 'Khu trung tâm',
  'foot.1': 'Bản đồ số dịch vụ Đặc khu Phú Quốc: tra cứu địa điểm, tìm đường và đọc tin về đảo ngọc.',
  'foot.2': 'Nguồn dữ liệu: địa điểm và bản đồ © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> (giấy phép ODbL); ảnh từ Wikimedia Commons và Flickr theo giấy phép mở (ghi tác giả ở từng ảnh); bài viết thuộc các trang báo nêu tên.',
  'foot.3': 'Quyền riêng tư: chỉ dùng số điện thoại để đăng nhập và lưu địa điểm yêu thích; vị trí chỉ được hỏi khi bạn bấm nút định vị.',
  'toast.filter': 'Đang lọc: {x}', 'toast.area': 'Khu vực: {x}',
  'ar.n': 'Bắc đảo', 'ar.d': 'Dương Đông', 'ar.h': 'Hàm Ninh', 'ar.b': 'Bãi Trường', 'ar.a': 'An Thới',
  'ar.n.s': 'Giải trí, resort, biển', 'ar.d.s': 'Chợ đêm, cầu tàu, sân bay', 'ar.h.s': 'Làng chài, hải sản', 'ar.b.s': 'Bãi dài, resort ven biển', 'ar.a.s': 'Nam đảo, cảng, bãi Sao',
  'it.1': 'Một ngày ở Nam đảo', 'it.1.s': 'Biển, cáp treo, lịch sử', 'it.2': 'Hoàng hôn Dương Đông', 'it.2.s': 'Chiều tối quanh trung tâm', 'it.3': 'Buổi sáng ở Hàm Ninh', 'it.3.s': 'Hải sản làng chài',
  'need.cafe': 'Cà phê', 'need.rent': 'Thuê xe', 'need.util': 'Tiện ích',
  'sug.1': 'Bãi Sao', 'sug.2': 'Hải sản', 'sug.3': 'Thuê xe máy', 'sug.4': 'Resort ven biển', 'sug.5': 'Cáp treo Hòn Thơm', 'sug.6': 'Chợ đêm',
  'sugq.1': 'Bãi Sao', 'sugq.2': 'Hải sản', 'sugq.3': 'Thuê xe máy', 'sugq.4': 'Resort', 'sugq.5': 'Cáp treo', 'sugq.6': 'Chợ đêm',
  'd.save': 'Lưu địa điểm', 'd.share': 'Chia sẻ', 'd.real': 'Ảnh thật', 'd.nph': '{n} ảnh', 'd.mixed': ' (có ảnh khu vực)',
  'd.fromyou': 'tính từ vị trí bạn', 'd.fromdd': 'tính từ Dương Đông', 
  'd.about': 'Giới thiệu', 'd.photos': 'Hình ảnh', 'd.photoN': ' – ảnh {n}', 'd.contact': 'Thông tin liên hệ', 'd.addr': 'Địa chỉ', 'd.zone': ', Đặc khu Phú Quốc',
  'd.hours': 'Giờ hoạt động', 'd.loc': 'Vị trí', 'd.onmap': 'Mở trên bản đồ',
  'd.note': 'Thông tin địa điểm lấy từ OpenStreetMap và có thể đã thay đổi. Hãy xác nhận với nơi đó trước khi đến.',
  'd.dirTitle': 'Mở chỉ đường', 'd.areaNote': 'Ảnh chụp khu vực lân cận (chưa có ảnh riêng của địa điểm). ', 'd.credits': 'Ảnh: ',
  'a.guest': 'Đang lưu trên thiết bị này.', 'a.nosync': 'Chưa đồng bộ được. Danh sách tạm lưu trên thiết bị này.', 'fav.item': 'Lưu: {x}', 'badge.hot': 'Hot', 'menu.open': 'Mở menu', 'menu.guest': 'Đăng nhập để đồng bộ', 'menu.explore': 'Khám phá', 'menu.discover': 'Nội dung', 'menu.pref': 'Tuỳ chọn', 'menu.share': 'Chia sẻ ứng dụng', 'nav.community': 'Cộng đồng', 'doc.community': 'Cộng đồng', 'c.title': 'Cộng đồng', 'c.sub': 'Chia sẻ khoảnh khắc và mẹo đi Phú Quốc.', 'c.new': 'Đăng bài', 'c.text': 'Bạn muốn chia sẻ điều gì?', 'c.cat': 'Chủ đề', 'c.beach': 'Bãi biển', 'c.food': 'Ăn uống', 'c.stay': 'Lưu trú', 'c.exp': 'Trải nghiệm', 'c.other': 'Khác', 'c.place': 'Địa điểm (không bắt buộc)', 'c.photo': 'Thêm ảnh', 'c.photorm': 'Bỏ ảnh', 'c.send': 'Đăng', 'c.sending': 'Đang đăng…', 'c.note': 'Bài đăng công khai, hiển thị tên tài khoản Google của bạn. Không đăng nội dung vi phạm pháp luật hay thông tin của người khác.', 'c.login': 'Đăng nhập để đăng bài, thích và báo cáo.', 'c.more': 'Xem thêm', 'c.loading': 'Đang tải…', 'c.empty': 'Chưa có bài nào. Hãy là người đầu tiên!', 'c.off': 'Tab Cộng đồng đang được chuẩn bị. Bạn quay lại sau nhé.', 'c.err': 'Chưa gửi được. Thử lại sau ít phút.', 'c.wait': 'Mỗi phút chỉ đăng được 1 bài.', 'c.big': 'Không đọc được ảnh này.', 'c.posted': 'Đã đăng bài', 'c.del': 'Xoá bài', 'c.delq': 'Bấm lần nữa để xoá', 'c.deleted': 'Đã xoá bài', 'c.report': 'Báo cáo', 'c.reported': 'Đã gửi báo cáo, cảm ơn bạn.', 'c.hide': 'Ẩn người này', 'c.hidden': 'Đã ẩn bài của người này', 'c.r.spam': 'Spam', 'c.r.bad': 'Nội dung phản cảm', 'c.r.wrong': 'Sai sự thật', 'c.r.other': 'Lý do khác', 'c.like': 'Thích', 'c.menu': 'Tuỳ chọn bài viết', 'c.now': 'vừa xong', 'share.title': 'Chia sẻ', 'share.copy': 'Sao chép link', 'share.more': 'Gửi qua ứng dụng khác', 'share.close': 'Đóng', 'share.manual': 'Hãy nhấn giữ vào link để sao chép', 'share.item': 'Chia sẻ: {x}', 'share.suffix': ' – Khám phá Phú Quốc', 'share.copied': 'Đã sao chép liên kết chia sẻ',
  'fav.login': 'Đăng nhập để lưu địa điểm yêu thích', 'fav.rm': 'Đã bỏ lưu', 'fav.add': 'Đã lưu',
  'err.many': 'Bạn thử quá nhiều lần. Vui lòng đợi ít phút rồi thử lại.', 'err.net': 'Không có kết nối mạng.', 'err.popup': 'Trình duyệt chặn cửa sổ đăng nhập. Hãy mở trang bằng Safari hoặc Chrome và cho phép cửa sổ bật lên.',
  'err.op': 'Đăng nhập Google chưa được bật.', 'err.dom': 'Tên miền này chưa được cho phép trong Firebase.', 'err.gen': 'Có lỗi xảy ra, vui lòng thử lại.',
  'a.login': 'Đăng nhập', 'a.maint': 'Tính năng đăng nhập đang được bảo trì. Bạn vẫn có thể xem bản đồ, tìm kiếm và đọc bài viết bình thường; vui lòng quay lại sau để lưu địa điểm yêu thích.',
  'a.t.in': 'Lưu những nơi bạn muốn đến', 'a.perk1': 'Lưu địa điểm yêu thích bằng một chạm', 'a.perk2': 'Đăng nhập để giữ danh sách trên mọi thiết bị', 'a.perk3': 'Dùng tài khoản Google, không cần mật khẩu mới',
  'a.google': 'Tiếp tục với Google', 'a.opening': 'Đang mở Google…', 'a.gnote': 'Bằng việc tiếp tục, bạn đồng ý để chúng tôi dùng tên và email Google chỉ để đăng nhập. Nếu đang mở trong ứng dụng chat, hãy mở bằng Safari hoặc Chrome.',
  'a.hello': 'Xin chào', 'a.saved': '{n} mục đã lưu', 'a.savedT': 'Đã lưu', 'a.unsave': 'Bỏ lưu {n}', 'a.noneT': 'Chưa lưu mục nào', 'a.noneD': 'Bấm trái tim ở địa điểm hoặc bài viết để lưu lại.', 'a.explore': 'Khám phá địa điểm',
  'a.out': 'Đăng xuất', 'a.keep': 'Danh sách được lưu vào tài khoản của bạn và đồng bộ giữa các máy.',
  'a.ok': 'Đăng nhập thành công', 'a.outok': 'Đã đăng xuất'
},
en: {
  'cat.all': 'All', 'cat.hotel': 'Hotels', 'cat.food': 'Restaurants', 'cat.cafe': 'Cafés', 'cat.fun': 'Attractions', 'cat.beach': 'Beaches', 'cat.rent': 'Rentals', 'cat.util': 'Services',
  'cat1.all': 'Place', 'cat1.hotel': 'Hotel', 'cat1.food': 'Restaurant', 'cat1.cafe': 'Café', 'cat1.fun': 'Attraction', 'cat1.beach': 'Beach', 'cat1.rent': 'Rental', 'cat1.util': 'Service',
  'doc.title': 'Discover Phú Quốc – Places, travel and map',
  'd.phone': 'Phone', 'd.web': 'Website', 'more.res': 'Show more results', 't.hotel': 'Hotel', 't.guesthouse': 'Guesthouse', 't.hostel': 'Hostel', 't.motel': 'Motel', 't.apartment': 'Apartment', 't.bungalow': 'Bungalow', 't.camp': 'Campsite', 't.resort': 'Resort', 't.restaurant': 'Restaurant', 't.fastfood': 'Fast food', 't.foodcourt': 'Food court', 't.market': 'Market', 't.cafe': 'Café', 't.bar': 'Bar', 't.icecream': 'Ice cream', 't.sight': 'Attraction', 't.viewpoint': 'Viewpoint', 't.museum': 'Museum', 't.themepark': 'Theme park', 't.zoo': 'Zoo', 't.aquarium': 'Aquarium', 't.temple': 'Temple or church', 't.nightclub': 'Nightclub', 't.cinema': 'Cinema', 't.waterpark': 'Water park', 't.park': 'Park', 't.golf': 'Golf course', 't.massage': 'Massage', 't.beach': 'Beach', 't.carrental': 'Car rental', 't.motorental': 'Motorbike rental', 't.bikerental': 'Bike rental', 't.rental': 'Rental shop', 't.hospital': 'Hospital', 't.clinic': 'Clinic', 't.pharmacy': 'Pharmacy', 't.atm': 'ATM', 't.bank': 'Bank', 't.exchange': 'Currency exchange', 't.fuel': 'Petrol station', 't.police': 'Police', 't.post': 'Post office', 't.ferry': 'Ferry terminal', 't.bus': 'Bus station', 't.supermarket': 'Supermarket', 't.convenience': 'Convenience store', 't.mall': 'Shopping mall', 't.travel': 'Travel agency', 't.airport': 'Airport', 'c.mind': 'What’s on your mind about Phu Quoc?', 'c.create': 'Create post', 'c.photo1': 'Photo', 'c.place1': 'Place', 'c.addphoto': 'Add a photo to your post', 'c.cm': 'Comment', 'c.ncm': '{n} comments', 'c.ncm.1': '1 comment', 'c.reply': 'Reply', 'c.delc': 'Delete', 'c.wcm': 'Write a comment…', 'c.nocm': 'No comments yet.', 'c.replying': 'Replying to {x}', 'c.logincm': 'Sign in to comment', 'c.cwait': 'You are commenting too fast, wait a few seconds.', 'c.coff': 'Comments are being set up.', 'doc.desc': 'Discover top places, restaurants, beaches, travel guides and the digital map of Phú Quốc Special Zone.',
  'doc.map': 'Service map', 'doc.search': 'Search', 'doc.home': 'Home', 'doc.me': 'Profile', 'doc.news': 'News & articles',
  'brand': 'DISCOVER PHÚ QUỐC', 'brand.name': 'Discover Phú Quốc',
  'map.aria': 'Map of Phú Quốc Special Zone', 'search.open': 'Open search', 'search.ph': 'Search hotels, restaurants, beaches…', 'chips.aria': 'Service categories',
  'locate': 'My location', 'zin': 'Zoom in', 'zout': 'Zoom out', 'grab': 'Drag to expand or collapse',
  'search.kicker': 'What would you like to discover?', 'search.input': 'Search places, services, areas…', 'search.input.aria': 'Search places', 'search.clear': 'Clear search',
  'filter.cat': 'Filter by category', 'distance': 'Distance', 'any': 'Anywhere',
  'nav.home': 'Home', 'nav.map': 'Map', 'nav.search': 'Search', 'nav.me': 'Profile', 'nav.aria': 'Main navigation',
  'nav.meUser': 'Profile, {p}', 'nav.meIn': 'Profile, sign in',
  'back': 'Back', 'home': 'Home',
  'news.kicker': 'NEWS & GUIDES', 'news.h1': 'Island stories', 'news.filter': 'Filter articles',
  'news.kind.news': 'News', 'news.kind.guide': 'Guide', 'news.kind.itin': 'Itinerary', 'news.all': 'All',
  'news.nodate': 'Date unknown', 'news.langen': 'English', 'news.langvi': 'Vietnamese', 'news.illus': 'Illustrative photo: {x}',
  'news.sub': 'Press coverage and travel guides about Phú Quốc. Latest item in the archive: {d}. Photos are illustrative only. Prices, hours and itineraries may have changed, so check the original article.',
  'news.note': 'Content belongs to the publishers named. This app only links to articles and does not copy them.',
  'hero.a': 'Seen from above', 'hero.b': 'every shade of sea', 'hero.ai': 'AI illustration', 'hero.alt': 'Illustration of islands seen from above',
  'me.kicker': 'PROFILE', 'priv.sum': 'Privacy and data',
  'priv.1': 'When you sign in with Google (Firebase Authentication), we receive your name and email address to create your account. We do not use them for advertising or share them with third parties.',
  'priv.2': 'Your saved list is kept on your device (localStorage). When you sign in, it is also stored in your account (Google Firestore) to sync across devices; only you can read it.',
  'priv.3': 'Your location is requested only when you tap the locate button and is not stored. Place details come from OpenStreetMap.',
  'ga.title': 'Usage statistics', 'ga.msg': 'Allow Google Analytics to count anonymous visits so we can improve the app? It uses cookies.', 'ga.yes': 'Allow', 'ga.no': 'Decline', 'ga.toggle': 'Allow usage statistics (Google Analytics)', 'priv.5': 'If you agree, Google Analytics uses cookies to collect usage figures: pages viewed, search terms, language, device type and approximate region. We never send your phone number. You can turn it off at any time in the Profile tab.', 'priv.4': 'Support or data deletion requests: open an issue on the <a href="https://github.com/lawson-ng/phuquoc-map/issues" target="_blank" rel="noopener">project feedback page</a>.',
  'lang.t': 'Language', 'lang.switch': 'Change language', 'lang.cur': 'Current language: {n}',
  'detail.aria': 'Place details',
  'areaPhoto': 'Area photo', 'areaAlt': ' (area photo)',
  'from.real': 'from your location', 'from.center': 'from central Dương Đông',
  'geo.no': 'Your browser does not support geolocation', 'geo.out': 'You are outside Phú Quốc island; distances are measured from your current location', 'geo.deny': 'Location permission not granted, using central Dương Đông',
  'places': '{n} places', 'nplaces': '{n} places',
  'more': 'View details', 'directions': 'Directions',
  'near.you': 'Near you', 'near.center': 'Around central Dương Đông', 'near.all': 'All categories',
  'results': '{n} results', 'results.1': '1 result', 'within': 'Within {x}', 'clearf': 'Clear filters', 'sort': 'Sorted by nearest · {f}',
  'empty.t': 'No matching places', 'empty.d': 'Try “seafood”, “Sao Beach” or widen the distance.',
  'recent': 'Recently viewed', 'clearall': 'Clear all', 'del.aria': 'Remove {t} from the list', 'sug.t': 'Ideas to get started', 'cats.t': 'Categories',
  'call': 'Call', 
  'home.hero1': 'Discover<br>Phú Quốc', 'home.hero.sub': 'Where to go, what to eat and do on the Pearl Island?', 'home.hero.alt': 'Sao Beach, Phú Quốc', 'home.map': 'Explore on the map',
  'photo.by': 'Photo: {x}', 'qc.hotel': 'Stay', 'qc.food': 'Eat', 'qc.beach': 'Beaches', 'qc.fun': 'Fun',
  'home.feat': 'Top places', 'seeall': 'See all',
  'home.areas': 'Pick a corner of the island', 'home.areas.sub': 'Browse places by area',
  'home.itin': 'Suggested itineraries', 'home.itin.sub': 'Ways to combine places by area; opening hours and travel time are not accounted for',
  'home.news': 'News & guides', 'home.more': 'Explore more', 'home.more.sub': 'Useful services and other areas', 'home.center': 'Town centre',
  'foot.1': 'A digital service map of Phú Quốc Special Zone: look up places, get directions and read news about the island.',
  'foot.2': 'Data sources: places and map © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> (ODbL); photos from Wikimedia Commons and Flickr under open licences (credited per photo); articles belong to the named publishers.',
  'foot.3': 'Privacy: your phone number is used only to sign in and save favourites; location is requested only when you tap the locate button.',
  'toast.filter': 'Filtering: {x}', 'toast.area': 'Area: {x}',
  'ar.n': 'North Island', 'ar.d': 'Dương Đông', 'ar.h': 'Hàm Ninh', 'ar.b': 'Long Beach', 'ar.a': 'An Thới',
  'ar.n.s': 'Theme parks, resorts, beaches', 'ar.d.s': 'Night market, pier, airport', 'ar.h.s': 'Fishing village, seafood', 'ar.b.s': 'Long beach, beachfront resorts', 'ar.a.s': 'South island, port, Sao Beach',
  'it.1': 'A day in the south', 'it.1.s': 'Beach, cable car, history', 'it.2': 'Dương Đông at sunset', 'it.2.s': 'Evening around the town centre', 'it.3': 'A morning in Hàm Ninh', 'it.3.s': 'Fishing-village seafood',
  'need.cafe': 'Cafés', 'need.rent': 'Rentals', 'need.util': 'Services',
  'sug.1': 'Sao Beach', 'sug.2': 'Seafood', 'sug.3': 'Motorbike rental', 'sug.4': 'Beach resorts', 'sug.5': 'Hòn Thơm cable car', 'sug.6': 'Night market',
  'sugq.1': 'Sao Beach', 'sugq.2': 'Seafood', 'sugq.3': 'Motorbike', 'sugq.4': 'Resort', 'sugq.5': 'Cable car', 'sugq.6': 'Night market',
  'd.save': 'Save place', 'd.share': 'Share', 'd.real': 'Real photo', 'd.nph': '{n} photos', 'd.mixed': ' (includes area photos)',
  'd.fromyou': 'from your location', 'd.fromdd': 'from Dương Đông', 
  'd.about': 'About', 'd.photos': 'Photos', 'd.photoN': ' – photo {n}', 'd.contact': 'Contact', 'd.addr': 'Address', 'd.zone': ', Phú Quốc Special Zone',
  'd.hours': 'Opening hours', 'd.loc': 'Location', 'd.onmap': 'Open on map',
  'd.note': 'Place details come from OpenStreetMap and may be out of date. Please confirm with the place before you go.',
  'd.dirTitle': 'Open directions', 'd.areaNote': 'Photo of the surrounding area (no photo of the place itself yet). ', 'd.credits': 'Photos: ',
  'a.guest': 'Saved on this device.', 'a.nosync': 'Could not sync. Your list is kept on this device for now.', 'fav.item': 'Save: {x}', 'badge.hot': 'Hot', 'menu.open': 'Open menu', 'menu.guest': 'Sign in to sync', 'menu.explore': 'Explore', 'menu.discover': 'Discover', 'menu.pref': 'Preferences', 'menu.share': 'Share the app', 'nav.community': 'Community', 'doc.community': 'Community', 'c.title': 'Community', 'c.sub': 'Share your Phu Quoc moments and tips.', 'c.new': 'Post', 'c.text': 'What would you like to share?', 'c.cat': 'Topic', 'c.beach': 'Beach', 'c.food': 'Food', 'c.stay': 'Stay', 'c.exp': 'Experience', 'c.other': 'Other', 'c.place': 'Place (optional)', 'c.photo': 'Add photo', 'c.photorm': 'Remove photo', 'c.send': 'Publish', 'c.sending': 'Publishing…', 'c.note': 'Posts are public and show your Google account name. Do not post illegal content or other people’s information.', 'c.login': 'Sign in to post, like and report.', 'c.more': 'Load more', 'c.loading': 'Loading…', 'c.empty': 'No posts yet. Be the first!', 'c.off': 'The Community tab is being set up. Please check back later.', 'c.err': 'Could not send. Try again in a few minutes.', 'c.wait': 'You can post once per minute.', 'c.big': 'This image could not be read.', 'c.posted': 'Posted', 'c.del': 'Delete post', 'c.delq': 'Tap again to delete', 'c.deleted': 'Post deleted', 'c.report': 'Report', 'c.reported': 'Report sent, thank you.', 'c.hide': 'Hide this person', 'c.hidden': 'Posts from this person are hidden', 'c.r.spam': 'Spam', 'c.r.bad': 'Offensive content', 'c.r.wrong': 'Misleading', 'c.r.other': 'Other reason', 'c.like': 'Like', 'c.menu': 'Post options', 'c.now': 'just now', 'share.title': 'Share', 'share.copy': 'Copy link', 'share.more': 'Share via another app', 'share.close': 'Close', 'share.manual': 'Press and hold the link to copy', 'share.item': 'Share: {x}', 'share.suffix': ' – Discover Phú Quốc', 'share.copied': 'Share link copied',
  'fav.login': 'Sign in to save your favourite places', 'fav.rm': 'Removed from saved', 'fav.add': 'Saved',
  'err.many': 'Too many attempts. Please wait a few minutes and try again.', 'err.net': 'No network connection.', 'err.popup': 'Your browser blocked the sign-in window. Open the page in Safari or Chrome and allow pop-ups.',
  'err.op': 'Google sign-in is not enabled.', 'err.dom': 'This domain is not authorised in Firebase.', 'err.gen': 'Something went wrong, please try again.',
  'a.login': 'Sign in', 'a.maint': 'Sign-in is under maintenance. You can still use the map, search and read articles; come back later to save favourite places.',
  'a.t.in': 'Save the places you want to visit', 'a.perk1': 'Save favourite places with one tap', 'a.perk2': 'Sign in to keep your list on every device', 'a.perk3': 'Use your Google account, no new password',
  'a.google': 'Continue with Google', 'a.opening': 'Opening Google…', 'a.gnote': 'By continuing you agree that we use your Google name and email only to sign you in. If you are inside a chat app, open this page in Safari or Chrome.',
  'a.hello': 'Hello', 'a.saved': '{n} saved', 'a.savedT': 'Saved', 'a.unsave': 'Unsave {n}', 'a.noneT': 'Nothing saved yet', 'a.noneD': 'Tap the heart on a place or article to save it.', 'a.explore': 'Explore places',
  'a.out': 'Sign out', 'a.keep': 'Your list is stored in your account and synced across devices.',
  'a.ok': 'Signed in', 'a.outok': 'Signed out'
}
};

/* ====== bản dịch dữ liệu địa điểm (tiếng Anh) ====== */
var EN_NAME = { b1: 'Sao Beach (Bãi Sao)', b2: 'Bãi Dài Beach', b4: 'Ông Lang Beach', b5: 'Khem Beach (Bãi Khem)', f1: 'Ra Khơi Seafood Restaurant', f3: 'Phú Quốc Night Market', f4: 'Hương Biển Clay-pot Rice', f5: 'Hàm Ninh Crab Shack', c2: 'Cầu Tàu Pier Café', c4: 'Hàm Ninh View Café', v4: 'Dinh Cậu Temple', v5: 'Phú Quốc Prison', r1: 'Dương Đông Motorbike Rental', r2: 'An Thới E-vehicle Rental', r3: 'Airport Car Rental', u1: 'Phú Quốc International Airport', u2: 'Phú Quốc General Hospital', u3: 'An Thới Port', u4: 'Dương Đông Gas Station', u5: 'Dương Đông ATM Cluster' };
var EN_SUB = { 'Resort 5 sao': '5-star resort', 'Resort 4 sao': '4-star resort', 'Hải sản · Nướng': 'Seafood · Grill', 'Ẩm thực đường phố': 'Street food', 'Món Việt · Hải sản': 'Vietnamese · Seafood', 'Ghẹ hấp · Hải sản': 'Steamed crab · Seafood', 'Cà phê view biển': 'Seaview café', 'Cà phê bên vịnh': 'Bayside café', 'Công viên chủ đề': 'Theme park', 'Vườn thú bán hoang dã': 'Semi-wild safari park', 'Cáp treo · Công viên nước': 'Cable car · Water park', 'Di tích · Tham quan': 'Temple · Sightseeing', 'Di tích lịch sử': 'Historic site', 'Bãi biển cát trắng': 'White-sand beach', 'Bãi biển hoang sơ': 'Unspoiled beach', 'Bãi biển dài': 'Long beach', 'Bãi biển yên tĩnh': 'Quiet beach', 'Bãi biển cát mịn': 'Fine-sand beach', 'Xe máy · Xe đạp': 'Motorbikes · Bicycles', 'Xe điện · Xe máy điện': 'E-vehicles · E-scooters', 'Ô tô · Xe máy': 'Cars · Motorbikes', 'Sân bay': 'Airport', 'Bệnh viện · Cấp cứu 24/7': 'Hospital · 24/7 emergency', 'Cảng tàu · Phà': 'Port · Ferry', 'Trạm xăng': 'Gas station', 'ATM · Ngân hàng': 'ATM · Banks' };
var EN_DESC = {
  h1: 'Beachfront resort on Long Beach with an infinity pool, spa and several restaurants. About 10 minutes by car from the airport.',
  h2: 'A resort on quiet Khem Beach in the south of the island, with a private beach and many family facilities.',
  h3: 'A resort complex on Bãi Dài, close to VinWonders and Vinpearl Safari, well suited to families.',
  h5: '4-star beachfront resort on Long Beach with a pool, kids’ club and airport transfers.',
  f1: 'Fresh seafood picked from the tank and cooked to order. Airy space near Dương Đông pier.',
  f3: 'A lively night market with grilled seafood, herring salad, rolled ice cream and souvenirs.',
  f4: 'Clay-pot rice, caramelised braised fish and home-style Southern dishes, with seating right by the sea.',
  f5: 'Hàm Ninh crab steamed fresh in the fishing village, served with salt, pepper and lime the island way.',
  c2: 'A small café near the pier overlooking the Dương Đông river mouth and fishing boats coming home.',
  c4: 'A quiet café overlooking Hàm Ninh bay, a good place to rest on a busy road trip.',
  v1: 'Amusement park with many themed zones, shows and an evening spectacle, suitable for the whole family.',
  v2: 'A large semi-wild safari park, explored by special bus or on foot.',
  v3: 'Ride the world’s longest sea-crossing cable car from An Thới to Hòn Thơm island, which has a water park.',
  v4: 'A temple on a rock overlooking the Dương Đông river mouth, worshipped by local fishermen.',
  v5: 'A national historic site holding artefacts and reconstructed scenes from the war period.',
  b1: 'Soft white sand and clear, calm water, with sun-lounger rentals and beachside eateries.',
  b2: 'A long beach on the north-west of the island, quiet and famous for vivid sunsets.',
  b3: 'A stretch of sand about 20 km long on the west coast, home to many resorts, bars and restaurants.',
  b4: 'A small, peaceful beach with shallow water, good for families and anyone who wants to unwind.',
  b5: 'A cream-soft sand beach in the south of the island with blue, gentle water.',
  r1: 'Motorbike and bicycle rental by the day, with helmets and an island map. Hotel delivery and pickup.',
  r2: 'E-scooters and electric sightseeing vehicles, handy for the south of the island and Sao Beach.',
  r3: 'Car rental counter with driver or self-drive, ready as soon as you land.',
  u1: 'The island’s air gateway, with flights to many domestic and international cities.',
  u2: 'The Special Zone’s general hospital, accepting emergencies 24/7.',
  u3: 'Passenger port for the southern An Thới islands and the Hòn Thơm cable car line.',
  u4: 'Gas station for motorbikes and cars, opens early, close to the centre.',
  u5: 'Several ATMs from major banks, near Dương Đông market and eateries.'
};
var EN_AREA = { 'Bắc đảo': 'North Island', 'Bãi Trường': 'Long Beach' };
var EN_HD = { 'Lễ tân': 'Reception', 'Nhận / trả phòng': 'Check-in / check-out', 'Thứ 2 – Thứ 6': 'Mon – Fri', 'Thứ 7 – Chủ nhật': 'Sat – Sun', 'Thứ 2 – Chủ nhật': 'Mon – Sun', 'Ngày lễ': 'Public holidays', 'Dịch vụ ghế dù': 'Sun-lounger service', 'Giao xe tận nơi': 'Vehicle delivery', 'Khẩn cấp': 'Emergency' };
var EN_HT = { '24/24': '24/7', 'Mở cửa cả ngày': 'Open all day' };
var EN_ADDR = [['Đường Trần Hưng Đạo', 'Trần Hưng Đạo St'], ['Đường Bạch Đằng', 'Bạch Đằng St'], ['Đường 30/4', '30/4 St'], ['Thị trấn An Thới', 'An Thới Town'], ['Sân bay quốc tế Phú Quốc', 'Phú Quốc International Airport'], ['Làng chài Hàm Ninh', 'Hàm Ninh fishing village'], ['Chợ Dương Đông', 'Dương Đông Market'], ['Đảo Hòn Thơm', 'Hòn Thơm Island']];
var EN_NEWS = {
  n1: 'Phú Quốc welcomes 2.1 million foreign visitors in 10 months, beating its 2026 target', n2: 'Phú Quốc receives over 1 million foreign visitors in the first four months of the year', n3: 'Phú Quốc hotel occupancy surpasses Bali and Phuket',
  n4: 'Vietnam positions Phú Quốc as a world-class destination ahead of APEC 2027', n5: 'Phú Quốc tourism gears up for APEC 2027', n6: 'Phú Quốc tourism booms, drawing visitors from Asia to the West', n7: 'Phú Quốc boosts its international appeal ahead of APEC 2027', n8: 'Target of 8.5 million visitors in 2026 after a year of strong growth',
  g1: 'Phú Quốc travel guide from A to Z', g2: 'Tips for a 3-day, 2-night Phú Quốc trip: eating and having fun', g3: 'Detailed Phú Quốc itineraries for 2, 3, 4 and 5 days', g4: 'Complete, detailed Phú Quốc travel tips'
};
var EN_NSUM = { g1: 'A roundup of sights, food, stays and getting around.', g2: 'Short-trip itinerary ideas for first-time visitors.', g3: 'Itineraries by number of days, pick what fits your schedule.', g4: 'Best time to go, transport, costs and things to note. Article from 2023, so check prices again.' };
var EN_NTAG = { 'Du lịch': 'Travel', 'Hạ tầng': 'Infrastructure', 'Cẩm nang': 'Guide', 'Lịch trình': 'Itinerary' };

var DATA = {
  en: { name: EN_NAME, sub: EN_SUB, desc: EN_DESC, area: EN_AREA, hd: EN_HD, ht: EN_HT, addr: EN_ADDR, news: EN_NEWS, nsum: EN_NSUM, ntag: EN_NTAG,
    price: function (s) { return money(s.replace(/^Miễn phí$/, 'Free').replace(/^Từ (.+)\/đêm$/, 'From $1/night').replace(/^Từ (.+)\/ngày$/, 'From $1/day').replace(/^Ô tô từ (.+)\/ngày$/, 'Car from $1/day').replace(/^Vé từ (.+)$/, 'Tickets from $1').replace(/^Vé (.+)$/, 'Ticket $1').replace(/\/người$/, '/person'), ',', ' VND'); },
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], date: function (x, m) { return m[+x[1] - 1] + ' ' + +x[2] + ', ' + x[0]; }, dec: '.' }
};
function money(s, sep, cur) { return String(s).replace(/(\d{1,3}(?:\.\d{3})+)\s?đ/g, function (m, n) { return n.replace(/\./g, sep) + cur; }).replace(/(\d{1,3}(?:\.\d{3})+)/g, function (n) { return n.replace(/\./g, sep); }); }

var lang = 'vi';
function detect() {
  var sv = null; try { sv = localStorage.getItem('pq_lang'); } catch (e) {}
  if (sv && D[sv]) return sv;
  var nl = (navigator.language || 'vi').slice(0, 2).toLowerCase();
  return D[nl] ? nl : (nl === 'vi' ? 'vi' : 'en');
}
lang = detect();
function t(k, v) {
  var s = (D[lang] && D[lang][k]); if (s == null) s = D.en[k]; if (s == null) s = D.vi[k]; if (s == null) return k;
  if (v) for (var x in v) s = s.split('{' + x + '}').join(v[x]);
  return s;
}
function X() { return DATA[lang]; }
function area(a) { var x = X(); return x && x.area[a] || a; }
function localize(p) {
  if (!p._vi) p._vi = { name: p.name, sub: p.sub, desc: p.desc || '', addr: p.addr };
  var o = p._vi, x = X(), a = o.addr;
  if (x) x.addr.forEach(function (r) { a = a.replace(r[0], r[1]); });
  p.addr = a;
  if (!p.cur) { p.name = o.name; p.sub = t('t.' + o.sub); p.desc = ''; return; } /* địa điểm từ OpenStreetMap: giữ tên gốc */
  p.name = x && x.name[p.id] || o.name; p.sub = x && x.sub[o.sub] || o.sub; p.desc = x && x.desc[p.id] || o.desc;
}
function localizeNews(n) {
  if (!n._vi) n._vi = { title: n.title, sum: n.sum };
  var x = X();
  n.title = x && x.news[n.id] ? x.news[n.id] : n._vi.title;
  n.sum = x && x.nsum[n.id] ? x.nsum[n.id] : n._vi.sum;
}
function meta() { return LANGS.filter(function (l) { return l.id === lang; })[0] || LANGS[0]; }
function fmtNum(n) { return Number(n).toLocaleString(meta().loc); }
function fmtDate(d) {
  if (!d) return '';
  var x = X(); if (x) return x.date(d.split('-'), x.months);
  return d.split('-').reverse().join('/');
}
window.I18N = {
  LANGS: LANGS, get lang() { return lang; }, t: t, localize: localize, localizeNews: localizeNews, area: area, fmtNum: fmtNum, fmtDate: fmtDate,
  tag: function (g) { var x = X(); return x && x.ntag[g] || g; },
  set: function (l) { if (!D[l]) return; lang = l; try { localStorage.setItem('pq_lang', l); } catch (e) {} document.documentElement.lang = l; },
  decimal: function (s) { var x = X(); return s.replace('.', x ? x.dec : ','); },
  register: function (id, m, ui, data) { LANGS.push({ id: id, code: m.code, flag: m.flag, name: m.name, loc: m.loc }); D[id] = ui; DATA[id] = data; lang = detect(); document.documentElement.lang = lang; },
  money: money
};
document.documentElement.lang = lang;
})();
