/* ==== Đố vui trí tuệ: bộ câu đố tự biên soạn và câu đố mẹo dân gian, trình bày kiểu sách câu đố ==== */
'use strict';
/* [nhóm, câu đố, đáp án, hình, tuổi tối thiểu]  — hình là emoji hoặc tên hình vẽ trong ART */
const RIDDLES = [
  // ---- Con vật ----
  ['vat', 'Mào đỏ như lửa đầu non,\nSáng ra gáy ò ó o,\nGọi cả xóm dậy, nhắc trò đến trường.\nLà con gì?', 'Con gà trống', '🐓', 1],
  ['vat', 'Mình to như cái cột đình,\nMũi dài như vòi nước,\nTai to như chiếc quạt,\nĐi đâu đất rung rinh.\nLà con gì?', 'Con voi', '🐘', 1],
  ['vat', 'Sừng cong cong, da xám đen,\nGiúp nhà nông kéo cày trên ruộng,\nLưng cho bé ngồi thổi sáo thả diều.\nLà con gì?', 'Con trâu', '🐃', 1],
  ['vat', 'Không có chân mà bơi rất giỏi,\nCó vây, có vảy, thở bằng mang,\nỞ dưới ao hồ, sông suối.\nLà con gì?', 'Con cá', '🐟', 1],
  ['vat', 'Cõng nhà trên lưng đi khắp nơi,\nChậm rãi từng bước chẳng vội vàng,\nGặp nguy rụt cổ vào trong.\nLà con gì?', 'Con rùa', '🐢', 1],
  ['vat', 'Tám chân, hai càng,\nĐi ngang, đi ngang,\nỞ dưới ruộng đồng,\nNấu canh rau đay.\nLà con gì?', 'Con cua', '🦀', 1],
  ['vat', 'Tai dài, đuôi ngắn, lông trắng tinh,\nMê nhất cà rốt, nhảy tung tăng.\nLà con gì?', 'Con thỏ', '🐇', 1],
  ['vat', 'Râu dài, chân có đệm êm,\nĐêm về mắt sáng, rình bắt chuột,\nSưởi nắng kêu meo meo.\nLà con gì?', 'Con mèo', '🐈', 1],
  ['vat', 'Thấy chủ về thì vẫy đuôi,\nThấy người lạ thì sủa vang,\nTrông nhà giỏi nhất xóm.\nLà con gì?', 'Con chó', '🐕', 1],
  ['vat', 'Lông vằn vàng đen,\nGầm lên một tiếng cả rừng im,\nĐược gọi là chúa sơn lâm.\nLà con gì?', 'Con hổ', '🐅', 1],
  ['vat', 'Cổ cao, chân cũng cao,\nĐứng ăn lá tận ngọn cây,\nCao nhất trong các loài thú.\nLà con gì?', 'Hươu cao cổ', '🦒', 1],
  ['vat', 'Thích leo trèo, đuôi đu cành,\nGãi tai, nhăn mặt rất nhanh,\nMê ăn chuối chín.\nLà con gì?', 'Con khỉ', '🐒', 1],
  ['vat', 'Vo ve bay khắp vườn hoa,\nHút mật về làm mật ngọt,\nĐuôi có kim nhỏ, chớ trêu.\nLà con gì?', 'Con ong', '🐝', 1],
  ['vat', 'Lúc nhỏ là con sâu,\nRồi ngủ trong kén thật lâu,\nLớn lên cánh mỏng nhiều màu, bay quanh hoa.\nLà con gì?', 'Con bướm', '🦋', 1],
  ['vat', 'Ban ngày ngủ say,\nBan đêm mở mắt tròn xoe,\nXoay đầu nhìn quanh, bắt chuột đồng.\nLà con gì?', 'Con cú', '🦉', 1],
  ['vat', 'Mỏ dẹt, chân có màng,\nLạch bạch đi thành đàn,\nXuống ao bơi giỏi lắm.\nLà con gì?', 'Con vịt', '🦆', 1],
  ['vat', 'Ủn à ủn ỉn,\nMũi to, tai cụp,\nĂn no rồi lăn ra ngủ.\nLà con gì?', 'Con lợn', '🐖', 1],
  ['vat', 'Kêu be be,\nLông trắng xoăn tít,\nCho len dệt áo mùa đông.\nLà con gì?', 'Con cừu', '🐑', 1],
  ['vat', 'Gặm cỏ ngoài đồng,\nKêu "ò" thật to,\nCho sữa thơm ngon mỗi ngày.\nLà con gì?', 'Con bò', '🐄', 1],
  ['vat', 'Mình dài chẳng có chân,\nTrườn đi uốn lượn trên cỏ,\nThè lưỡi kêu xì xì.\nLà con gì?', 'Con rắn', '🐍', 1],
  ['vat', 'Ộp ộp bên bờ ao,\nNhảy xa, nhảy cao,\nLúc nhỏ là nòng nọc.\nLà con gì?', 'Con ếch', '🐸', 1],
  ['vat', 'Sống dưới biển mà thở bằng phổi,\nThông minh, vui vẻ, thích nhảy qua sóng,\nHay bơi theo thuyền.\nLà con gì?', 'Cá heo', '🐬', 2],
  ['vat', 'Nằm im bên bờ sông như khúc gỗ,\nHàm dài răng nhọn,\nHá miệng đớp mồi rất nhanh.\nLà con gì?', 'Cá sấu', '🐊', 1],
  ['vat', 'Lông xanh, lông đỏ, mỏ khoằm,\nĐậu cành bắt chước tiếng người.\nLà con gì?', 'Con vẹt', '🦜', 1],
  ['vat', 'Tám tay mềm mại dưới đáy biển,\nGặp nguy phun mực đen,\nRồi trốn biến đi.\nLà con gì?', 'Bạch tuộc', '🐙', 2],
  ['vat', 'Bé tí tẹo, đi thành hàng dài,\nCùng nhau khiêng mồi to hơn mình,\nChăm chỉ nhất vùng.\nLà con gì?', 'Con kiến', '🐜', 1],
  ['vat', 'Tám chân, giăng lưới góc nhà,\nNằm chờ con muỗi sa vào.\nLà con gì?', 'Con nhện', '🕷️', 2],
  ['vat', 'Bờm dài tung bay trong gió,\nBốn vó phi nhanh,\nHí vang trên thảo nguyên.\nLà con gì?', 'Con ngựa', '🐎', 1],
  ['vat', 'Giống ngựa mà chẳng phải ngựa,\nMặc áo kẻ sọc trắng đen suốt đời.\nLà con gì?', 'Ngựa vằn', '🦓', 1],
  ['vat', 'Lưng có bướu, đi giữa sa mạc,\nNhịn khát nhiều ngày,\nChở người qua cát nóng.\nLà con gì?', 'Lạc đà', '🐪', 2],
  ['vat', 'Có túi trước bụng để ôm con,\nNhảy bằng hai chân sau,\nSống ở nước Úc xa xôi.\nLà con gì?', 'Chuột túi', '🦘', 2],
  ['vat', 'Áo đen áo trắng tròn vo,\nCả ngày ăn lá trúc,\nĐáng yêu nhất rừng.\nLà con gì?', 'Gấu trúc', '🐼', 1],
  ['vat', 'Mình đầy gai nhọn,\nGặp nguy cuộn tròn như quả bóng gai.\nLà con gì?', 'Con nhím', '🦔', 2],
  ['vat', 'Ban ngày treo ngược mà ngủ,\nBan đêm bay đi tìm mồi,\nCó cánh mà không có lông.\nLà con gì?', 'Con dơi', '🦇', 2],
  ['vat', 'Cõng nhà xoắn ốc,\nBò chậm thật chậm,\nĐể lại vệt sáng trên lá.\nLà con gì?', 'Ốc sên', '🐌', 1],
  ['vat', 'Bay lượn trên trời cao,\nMắt tinh nhìn rõ con mồi tít dưới đất,\nLà vua của các loài chim.\nLà con gì?', 'Đại bàng', '🦅', 2],
  ['vat', 'Bờm vàng oai vệ,\nGầm vang đồng cỏ châu Phi,\nĐược gọi là vua muông thú.\nLà con gì?', 'Sư tử', '🦁', 1],
  ['vat', 'To nhất đại dương,\nPhun nước thành cột trên lưng,\nMà không phải là cá.\nLà con gì?', 'Cá voi', '🐳', 2],
  // ---- Cây, hoa, quả ----
  ['cay', 'Lá xanh tròn như chiếc nón,\nHoa hồng thơm ngát giữa đầm,\nMọc trong bùn mà chẳng hôi tanh.\nLà hoa gì?', 'Hoa sen', 'hoasen', 1],
  ['cay', 'Cong cong như vầng trăng khuyết,\nMọc thành buồng, thành nải,\nChín vàng, khỉ thích ăn.\nLà quả gì?', 'Quả chuối', '🍌', 1],
  ['cay', 'Vỏ xanh, ruột đỏ, hạt đen,\nMùa hè bổ ra mát lịm,\nGắn với chuyện Mai An Tiêm.\nLà quả gì?', 'Quả dưa hấu', '🍉', 1],
  ['cay', 'Mình đầy những mắt,\nMà chẳng nhìn thấy gì,\nĐầu đội vương miện lá xanh.\nLà quả gì?', 'Quả dứa', '🍍', 1],
  ['cay', 'Cây cao vút giữa trời,\nQuả to vỏ cứng,\nBên trong có nước ngọt mát.\nLà quả gì?', 'Quả dừa', '🥥', 1],
  ['cay', 'Hình như trái tim,\nChín vàng thơm lừng,\nMùa hè ngọt lịm.\nLà quả gì?', 'Quả xoài', '🥭', 1],
  ['cay', 'Bông vàng to như mâm,\nLuôn quay mặt theo ông mặt trời,\nHạt nhỏ ăn bùi.\nLà hoa gì?', 'Hoa hướng dương', '🌻', 1],
  ['cay', 'Củ dài màu cam,\nBạn thỏ thích nhất,\nĂn vào sáng mắt.\nLà củ gì?', 'Củ cà rốt', '🥕', 1],
  ['cay', 'Tròn tròn vỏ cam,\nBóc ra từng múi,\nNhiều vitamin C.\nLà quả gì?', 'Quả cam', '🍊', 1],
  ['cay', 'Quả đỏ hình trái tim nhỏ,\nHạt li ti nằm cả bên ngoài.\nLà quả gì?', 'Quả dâu tây', '🍓', 1],
  ['cay', 'Từng chùm tím biếc,\nQuả tròn mọng nước,\nLeo giàn mà lớn.\nLà quả gì?', 'Chùm nho', '🍇', 1],
  ['cay', 'Thân thẳng nhiều đốt,\nMọc thành lũy quanh làng,\nLàm rổ, làm rá, làm nhà.\nLà cây gì?', 'Cây tre', '🎋', 2],
  ['cay', 'Cánh đỏ thơm nồng,\nThân có gai nhọn,\nThường tặng nhau ngày lễ.\nLà hoa gì?', 'Hoa hồng', '🌹', 1],
  ['cay', 'Cánh hồng phơn phớt,\nNở rộ ngày Tết miền Bắc,\nBáo hiệu mùa xuân về.\nLà hoa gì?', 'Hoa đào', '🌸', 1],
  ['cay', 'Mọc ở ruộng nước,\nHạt vàng nặng trĩu,\nNuôi sống mọi người.\nLà cây gì?', 'Cây lúa', '🌾', 1],
  ['cay', 'Như chiếc ô xòe sau cơn mưa,\nMọc lên trên gỗ mục,\nCó loại ăn được, có loại rất độc.\nLà gì?', 'Cây nấm', '🍄', 2],
  ['cay', 'Sống giữa sa mạc,\nMình đầy gai nhọn,\nChẳng cần tưới nhiều nước.\nLà cây gì?', 'Cây xương rồng', '🌵', 1],
  ['cay', 'Quả đỏ tròn tròn,\nNấu canh chua, làm nước sốt,\nAi cũng tưởng là rau.\nLà quả gì?', 'Quả cà chua', '🍅', 1],
  ['cay', 'Bé như ngón tay,\nĐỏ au, đỏ chói,\nCắn vào cay xé lưỡi.\nLà quả gì?', 'Quả ớt', '🌶️', 1],
  ['cay', 'Củ trắng nhiều tép,\nMùi hăng hắc,\nGiúp phòng cảm cúm.\nLà củ gì?', 'Củ tỏi', '🧄', 2],
  ['cay', 'Nằm sâu trong đất,\nVỏ tím, ruột vàng,\nNướng lên thơm phức, ăn bùi.\nLà củ gì?', 'Khoai lang', '🍠', 2],
  ['cay', 'Cây cao lá to,\nĐứng giữa sân đình làng,\nTỏa bóng mát cho cả xóm.\nLà cây gì?', 'Cây đa', '🌳', 2],
  ['cay', 'Lá kim xanh mãi,\nMùa đông vẫn tươi,\nNgười ta treo đèn, treo sao trang trí.\nLà cây gì?', 'Cây thông', '🌲', 2],
  // ---- Đồ vật ----
  ['do', 'Có lông mà chẳng phải chim,\nSáng tối hai lần cùng bé,\nĐánh bay sâu răng.\nLà cái gì?', 'Bàn chải đánh răng', '🪥', 1],
  ['do', 'Có mặt mà chẳng có miệng,\nKim chạy vòng quanh,\nTích tắc suốt ngày đêm.\nLà cái gì?', 'Đồng hồ', '⏰', 1],
  ['do', 'Mình thon có ruột đen,\nĐi đến đâu để lại dấu đến đó,\nCàng viết càng ngắn lại.\nLà cái gì?', 'Bút chì', '✏️', 1],
  ['do', 'Gấp lại thì nhỏ,\nMở ra thì to,\nChe mưa, che nắng trên đầu.\nLà cái gì?', 'Cái ô', '☂️', 1],
  ['do', 'Làm bằng lá, tròn và nhọn đầu,\nĐội lên che nắng che mưa,\nQuai lụa hồng, bà mẹ quê hay đội.\nLà cái gì?', 'Nón lá', 'nonla', 1],
  ['do', 'Có lưng mà chẳng có bụng,\nCó bốn chân mà chẳng biết đi,\nAi mỏi thì ngồi lên.\nLà cái gì?', 'Cái ghế', '🪑', 1],
  ['do', 'Mặt sáng trong veo,\nBé cười nó cũng cười,\nBé nhăn nó cũng nhăn.\nLà cái gì?', 'Cái gương', '🪞', 1],
  ['do', 'Ngày thì ngủ yên,\nTối bật công tắc lên,\nSáng choang cả nhà.\nLà cái gì?', 'Bóng đèn', '💡', 1],
  ['do', 'Có rất nhiều trang,\nNhiều chữ, nhiều tranh,\nCàng đọc càng thêm giỏi.\nLà cái gì?', 'Quyển sách', '📚', 1],
  ['do', 'Hai anh em giống hệt nhau,\nĐi đâu cũng có đôi,\nGắp cơm, gắp rau mỗi bữa.\nLà cái gì?', 'Đôi đũa', '🥢', 1],
  ['do', 'Ba cánh quay vù vù,\nMùa hè đem gió mát,\nCắm điện là quay.\nLà cái gì?', 'Cái quạt điện', 'quat', 1],
  ['do', 'Nhà ở thật xa,\nVẫn nghe thấy giọng bà,\nÁp vào tai là nói chuyện.\nLà cái gì?', 'Điện thoại', '📱', 1],
  ['do', 'Có cánh mà không phải chim,\nBay cao nhờ gió,\nSợi dây dài nằm trong tay bé.\nLà cái gì?', 'Cánh diều', 'dieu', 1],
  ['do', 'Năm cánh đỏ rực,\nCó nến bên trong,\nĐêm rằm tháng Tám bé rước khắp xóm.\nLà cái gì?', 'Đèn ông sao', 'denongsao', 1],
  ['do', 'Gói bằng lá dong,\nVuông vức xanh xanh,\nTết đến cả nhà ngồi canh nồi.\nLà bánh gì?', 'Bánh chưng', 'banhchung', 1],
  ['do', 'Hai bánh tròn tròn,\nChân đạp thì chạy,\nKhông đạp thì dừng.\nLà cái gì?', 'Xe đạp', '🚲', 1],
  ['do', 'Hai lưỡi sắc bén,\nMở ra, khép lại,\nCắt giấy cắt vải ngon lành.\nLà cái gì?', 'Cái kéo', '✂️', 1],
  ['do', 'Mình tròn đầy hơi,\nBị đá lăn đi,\nCả đội chạy theo trên sân cỏ.\nLà cái gì?', 'Quả bóng', '⚽', 1],
  ['do', 'Nhỏ hơn bàn tay,\nMà mở được cánh cửa to,\nMất nó là đứng ngoài.\nLà cái gì?', 'Chìa khóa', '🔑', 1],
  ['do', 'Đánh vào kêu "tùng tùng",\nNgày khai giảng vang lừng,\nGọi bé vào lớp học.\nLà cái gì?', 'Cái trống', '🥁', 1],
  ['do', 'Mang trên lưng mỗi sớm,\nĐựng sách vở bút thước,\nCùng bé đến trường.\nLà cái gì?', 'Cặp sách', '🎒', 1],
  ['do', 'Hai tà thướt tha,\nMặc ngày lễ Tết,\nLà trang phục truyền thống của phụ nữ Việt.\nLà gì?', 'Áo dài', 'aodai', 1],
  ['do', 'Làm bằng đồng, có từ thời vua Hùng,\nGiữa mặt có ngôi sao,\nChim lạc bay vòng quanh.\nLà gì?', 'Trống đồng', 'trongdong', 2],
  ['do', 'Cái nồi biết tự nấu,\nCắm điện, đổ gạo, đổ nước,\nLát sau cơm chín thơm.\nLà cái gì?', 'Nồi cơm điện', 'noicom', 1],
  ['do', 'Hộp to lạnh buốt,\nGiữ đồ ăn tươi lâu,\nMở cửa là thấy đèn sáng.\nLà cái gì?', 'Tủ lạnh', '🧊', 2],
  ['do', 'Kim nhỏ có lỗ,\nXâu sợi chỉ vào,\nKhâu áo, vá quần.\nLà cái gì?', 'Kim chỉ', '🪡', 2],
  // ---- Thiên nhiên ----
  ['tn', 'Sáng ra mọc đằng đông,\nChiều về lặn đằng tây,\nTỏa nắng sưởi ấm muôn loài.\nLà gì?', 'Mặt trời', '☀️', 1],
  ['tn', 'Lúc tròn, lúc khuyết,\nChỉ sáng ban đêm,\nRằm tháng Tám tròn nhất.\nLà gì?', 'Mặt trăng', '🌙', 1],
  ['tn', 'Lấp lánh đầy trời đêm,\nĐếm mãi chẳng hết,\nNháy mắt với bé.\nLà gì?', 'Ngôi sao', '⭐', 1],
  ['tn', 'Bảy màu cong cong,\nHiện ra sau mưa,\nNhư chiếc cầu trên trời.\nLà gì?', 'Cầu vồng', '🌈', 1],
  ['tn', 'Trắng xốp như bông,\nTrôi lững lờ trên trời,\nNặng nước thì thành mưa.\nLà gì?', 'Đám mây', '☁️', 1],
  ['tn', 'Không nhìn thấy hình,\nChỉ nghe vi vu,\nLay cây, thổi diều bay cao.\nLà gì?', 'Cơn gió', '🌬️', 1],
  ['tn', 'Từ trời rơi xuống,\nTí tách, tí tách,\nCây cối reo vui.\nLà gì?', 'Cơn mưa', '🌧️', 1],
  ['tn', 'Trắng tinh như bông,\nLạnh buốt, rơi xuống xứ lạnh,\nBé nặn thành người tuyết.\nLà gì?', 'Bông tuyết', '❄️', 1],
  ['tn', 'Đỏ rực, nóng bỏng,\nNấu chín thức ăn,\nTrẻ em không được nghịch.\nLà gì?', 'Ngọn lửa', '🔥', 1],
  ['tn', 'Lóe sáng giữa trời giông,\nRồi ầm ầm vang dội,\nNhanh hơn cả tiếng sấm.\nLà gì?', 'Tia chớp', '⚡', 2],
  ['tn', 'Ngọn núi khổng lồ,\nThỉnh thoảng phun lửa,\nDung nham đỏ chảy tràn.\nLà gì?', 'Núi lửa', '🌋', 2],
  ['tn', 'Nước mặn mênh mông,\nSóng vỗ rì rào,\nCát trắng, gió lộng.\nLà gì?', 'Biển', '🌊', 1],
  ['tn', 'Hành tinh xanh nơi ta sống,\nCó đất, có nước, có muôn loài,\nQuay quanh Mặt Trời mỗi năm một vòng.\nLà gì?', 'Trái Đất', '🌍', 2],
  // ---- Cơ thể ----
  ['ct', 'Hai hàng rào trắng,\nĐứng trong miệng xinh,\nNhai cơm nhai bánh.\nLà gì?', 'Hàm răng', '🦷', 1],
  ['ct', 'Hai cửa sổ nhỏ,\nMở ra thấy mọi thứ,\nKhép lại là tối thui.\nLà gì?', 'Đôi mắt', '👀', 1],
  ['ct', 'Hai bên đầu,\nNghe tiếng mẹ ru,\nNghe chim hót hay.\nLà gì?', 'Đôi tai', '👂', 1],
  ['ct', 'Mười anh em chia hai nhà,\nCầm bút, cầm thìa,\nViết chữ, vẽ tranh.\nLà gì?', 'Bàn tay', '✋', 1],
  ['ct', 'Đứng giữa khuôn mặt,\nHít vào thở ra,\nNgửi mùi hoa thơm.\nLà gì?', 'Cái mũi', '👃', 1],
  ['ct', 'Đập thình thịch suốt ngày đêm,\nĐưa máu đi khắp người,\nĐặt tay lên ngực là nghe.\nLà gì?', 'Trái tim', '🫀', 2],
  // ---- Phương tiện ----
  ['xe', 'Có cánh mà chẳng có lông,\nChở người bay qua mây trắng,\nĐi xa nghìn dặm một ngày.\nLà gì?', 'Máy bay', '✈️', 1],
  ['xe', 'Chạy trên đường ray,\nXình xịch xình xịch,\nKéo theo cả đoàn toa dài.\nLà gì?', 'Tàu hỏa', '🚂', 1],
  ['xe', 'Nhiều ghế, nhiều cửa,\nĐỗ ở bến đón khách,\nChở cả lớp đi tham quan.\nLà gì?', 'Xe buýt', '🚌', 1],
  ['xe', 'Còi kêu "ò e ò e",\nChở người ốm đến bệnh viện,\nMọi xe đều nhường đường.\nLà gì?', 'Xe cấp cứu', '🚑', 1],
  ['xe', 'Màu đỏ, có thang dài,\nPhun nước dập lửa,\nCứu người khi có cháy.\nLà gì?', 'Xe cứu hỏa', '🚒', 1],
  ['xe', 'Lênh đênh trên sông,\nCánh buồm căng gió,\nĐưa người sang bờ.\nLà gì?', 'Thuyền buồm', '⛵', 1],
  ['xe', 'Đuôi phun lửa đỏ,\nVút thẳng lên trời,\nĐưa người ra vũ trụ.\nLà gì?', 'Tên lửa', '🚀', 1],
  ['xe', 'Cánh quạt trên đầu,\nBay lên thẳng đứng,\nĐáp xuống nóc nhà cao.\nLà gì?', 'Trực thăng', '🚁', 2],
  ['xe', 'Hai bánh chạy bằng máy,\nĐi trên đường phố Việt Nam nhiều nhất,\nNgồi sau phải đội mũ bảo hiểm.\nLà gì?', 'Xe máy', 'xemay', 1],
  // ---- Quê hương Việt Nam ----
  ['vn', 'Lá cờ nền đỏ thắm,\nỞ giữa có ngôi sao vàng năm cánh.\nLà cờ của nước nào?', 'Việt Nam', '🇻🇳', 1],
  ['vn', 'Một ngôi chùa nhỏ xinh,\nĐứng trên một cây cột giữa hồ sen,\nỞ thủ đô Hà Nội.\nLà chùa gì?', 'Chùa Một Cột', 'chuamotcot', 2],
  ['vn', 'Bánh tròn có nhân,\nĂn vào dịp rằm tháng Tám,\nCùng ngắm trăng, rước đèn.\nLà bánh gì?', 'Bánh trung thu', '🥮', 1],
  ['vn', 'Bánh trắng, nước dùng trong,\nThêm hành, thêm thịt bò,\nMón ăn nổi tiếng của Hà Nội.\nLà món gì?', 'Phở', '🍜', 2],
  ['vn', 'Thủ đô của nước Việt Nam,\nCó Hồ Gươm, Tháp Rùa,\nCó Văn Miếu – Quốc Tử Giám.\nLà thành phố nào?', 'Hà Nội', '🏛️', 2],
  ['vn', 'Có hàng nghìn hòn đảo đá,\nNước biển xanh như ngọc,\nỞ tỉnh Quảng Ninh, là di sản thế giới.\nLà nơi nào?', 'Vịnh Hạ Long', '🏝️', 3],
  ['vn', 'Đền thờ các Vua Hùng dựng nước,\nỞ tỉnh Phú Thọ,\nGiỗ Tổ mùng 10 tháng 3 âm lịch.\nLà nơi nào?', 'Đền Hùng', '⛰️', 3],
  ['vn', 'Con sông dài chảy qua nhiều nước,\nVào Việt Nam chia làm nhiều nhánh,\nNên còn được gọi là sông Cửu Long.\nLà sông nào?', 'Sông Mê Kông', '🏞️', 3],
  ['vn', 'Thành phố lớn nhất miền Nam,\nMang tên Bác Hồ kính yêu.\nLà thành phố nào?', 'Thành phố Hồ Chí Minh', '🏙️', 3],
  ['vn', 'Ngày Tết cổ truyền,\nNgười lớn trao bé chiếc phong bao đỏ,\nChúc bé hay ăn chóng lớn.\nLà gì?', 'Lì xì', '🧧', 1],
  // ---- Bổ sung: quả quê ----
  ['cay', 'Chùm quả đỏ au,\nVỏ sần như vảy,\nBóc ra cùi trắng ngọt lịm,\nMùa hè chín đỏ cả vườn.\nLà quả gì?', 'Quả vải', 'vai', 1],
  ['cay', 'Quả to nặng trĩu,\nVỏ đầy gai nhỏ,\nMúi vàng thơm ngát,\nMọc ngay trên thân cây.\nLà quả gì?', 'Quả mít', 'mit', 1],
  ['cay', 'Vỏ gai tua tủa,\nMùi thơm rất nồng,\nNgười thì mê tít, người bịt mũi chạy.\nLà quả gì?', 'Quả sầu riêng', 'saurieng', 2],
  ['cay', 'Vỏ xanh từng mắt như vảy,\nChín mềm tách ra,\nRuột trắng ngọt mát,\nHạt đen bóng nhánh.\nLà quả gì?', 'Quả na', 'na', 1],
  ['cay', 'Thân thẳng chẳng cành,\nQuả treo quanh ngọn,\nChín thì ruột vàng cam,\nHạt đen bên trong.\nLà quả gì?', 'Quả đu đủ', 'dudu', 1],
  ['cay', 'Vỏ đỏ nhiều gai,\nRuột đỏ như son,\nNgày Tết đồ xôi đỏ thắm.\nLà quả gì?', 'Quả gấc', 'gac', 2],
  ['cay', 'Tròn tròn màu cam,\nĐội mũ lá xanh trên đầu,\nThu về chín ngọt mềm.\nLà quả gì?', 'Quả hồng', 'hong', 1],
  ['cay', 'Quả to tròn,\nVỏ xanh vàng thơm tinh dầu,\nBóc ra từng múi mọng,\nTrung thu bày mâm cỗ.\nLà quả gì?', 'Quả bưởi', 'buoi', 1],
  ['cay', 'Vỏ vàng tươi, vị chua lè,\nVắt vào cốc nước mát mùa hè.\nLà quả gì?', 'Quả chanh', '🍋', 1],
  ['cay', 'Quả đỏ quả xanh,\nCắn giòn tan,\nMỗi ngày một quả, khỏe mạnh cả năm.\nLà quả gì?', 'Quả táo', '🍎', 1],
  ['cay', 'Dài dài xanh xanh,\nLeo giàn mà lớn,\nĂn sống giòn giòn, mát ruột.\nLà quả gì?', 'Quả dưa chuột', '🥒', 1],
  ['cay', 'Áo tím bóng loáng,\nThân dài cong cong,\nNướng lên, kho tương đều ngon.\nLà quả gì?', 'Quả cà tím', '🍆', 2],
  ['cay', 'Bắp vàng hạt mẩy,\nRâu tóc xõa dài,\nLuộc lên thơm phức.\nLà gì?', 'Bắp ngô', '🌽', 1],
  ['cay', 'Vỏ nâu xù xì,\nRuột xanh hạt đen,\nCắt đôi đẹp như ngôi sao nhỏ.\nLà quả gì?', 'Quả kiwi', '🥝', 2],
  ['cay', 'Từng lớp áo trắng mỏng,\nCắt ra cay mắt,\nXào nấu thơm lừng.\nLà củ gì?', 'Củ hành tây', '🧅', 2],
  ['cay', 'Lá xanh cuộn tròn,\nLớp này bọc lớp khác,\nLuộc lên chấm nước mắm.\nLà rau gì?', 'Bắp cải', '🥬', 2],
  // ---- Nghề nghiệp ----
  ['nghe', 'Mặc áo dài thướt tha,\nĐứng trên bục giảng,\nDạy bé đọc, bé viết,\nThương bé như mẹ hiền.\nLà ai?', 'Cô giáo', '👩‍🏫', 1],
  ['nghe', 'Áo trắng, ống nghe,\nKhám bệnh, kê thuốc,\nGiúp người ốm mau khỏe.\nLà ai?', 'Bác sĩ', '🧑‍⚕️', 1],
  ['nghe', 'Đội nón ra đồng,\nCấy lúa, trồng rau,\nNắng mưa chẳng ngại,\nLàm ra hạt gạo nuôi người.\nLà ai?', 'Bác nông dân', '🧑‍🌾', 1],
  ['nghe', 'Đội mũ vàng, cầm bay,\nXếp gạch từng hàng,\nXây nên nhà cao cửa rộng.\nLà ai?', 'Chú thợ xây', '👷', 1],
  ['nghe', 'Đứng giữa ngã tư,\nTay ra hiệu, miệng thổi còi,\nGiúp xe cộ đi lại an toàn.\nLà ai?', 'Chú cảnh sát giao thông', '👮', 1],
  ['nghe', 'Nghe chuông là lên xe,\nVòi nước phun mạnh,\nDập lửa, cứu người.\nLà ai?', 'Chú lính cứu hỏa', '🧑‍🚒', 1],
  ['nghe', 'Đội mũ trắng cao cao,\nĐứng bên bếp lửa,\nNấu món ngon cho mọi người.\nLà ai?', 'Đầu bếp', '🧑‍🍳', 1],
  ['nghe', 'Ngồi trong buồng lái,\nĐưa máy bay cất cánh,\nBay qua những tầng mây.\nLà ai?', 'Phi công', '🧑‍✈️', 1],
  ['nghe', 'Cầm micro hát vang,\nGiọng ca trong trẻo,\nCả khán phòng vỗ tay.\nLà ai?', 'Ca sĩ', '🧑‍🎤', 1],
  ['nghe', 'Tay cầm cọ vẽ,\nPha màu lên giấy,\nVẽ núi sông, cỏ cây.\nLà ai?', 'Họa sĩ', '🧑‍🎨', 1],
  ['nghe', 'Chạy nhanh như gió,\nĐuổi theo trái bóng tròn,\nSút vào khung thành, cả sân reo hò.\nLà ai?', 'Cầu thủ bóng đá', '⚽', 1],
  ['nghe', 'Áo xanh, mũ cứng,\nCầm cờ, đeo súng,\nNgày đêm canh giữ biên cương.\nLà ai?', 'Chú bộ đội', '🪖', 2],
  ['nghe', 'Mặc áo bảo hộ, đeo kính,\nLàm thí nghiệm, pha hóa chất,\nTìm ra những điều mới lạ.\nLà ai?', 'Nhà khoa học', '🧑‍🔬', 2],
  ['nghe', 'Mặc bộ đồ thật dày,\nBay vào vũ trụ,\nĐi bộ ngoài không gian.\nLà ai?', 'Phi hành gia', '🧑‍🚀', 2],
  ['nghe', 'Cầm cờ lê, tua vít,\nXe hỏng chẳng lo,\nSửa xong lại chạy ro ro.\nLà ai?', 'Thợ sửa xe', '🧑‍🔧', 1],
  ['nghe', 'Kéo lưới ngoài khơi,\nThuyền về đầy cá,\nNắng gió mặn mòi.\nLà ai?', 'Ngư dân', '🎣', 2],
  ['nghe', 'Cầm kéo, cầm lược,\nCắt tóc gọn gàng,\nAi cũng đẹp hơn.\nLà ai?', 'Thợ cắt tóc', '💇', 1],
  ['nghe', 'Gõ phím lách cách,\nViết lệnh cho máy tính,\nLàm ra trò chơi, ứng dụng.\nLà ai?', 'Lập trình viên', '🧑‍💻', 3],
  ['nghe', 'Khám răng cho bé,\nNhắc bé đánh răng,\nGiữ hàm răng trắng sáng.\nLà ai?', 'Nha sĩ', '🦷', 2],
  ['nghe', 'Cầm bút viết mỗi ngày,\nViết truyện, viết thơ,\nIn thành sách cho bé đọc.\nLà ai?', 'Nhà văn', '✍️', 2],
  // ---- Đồ dùng học tập ----
  ['hoc', 'Hình chữ nhật nhỏ xinh,\nViết sai chẳng sợ,\nCó tớ xóa sạch ngay.\nLà cái gì?', 'Cục tẩy', 'tay', 1],
  ['hoc', 'Thẳng tắp một đường,\nTrên mình có số,\nKẻ dòng, đo dài.\nLà cái gì?', 'Thước kẻ', '📏', 1],
  ['hoc', 'Nhiều màu xinh xắn,\nTô tranh thật đẹp,\nCầm lâu dính tay sáp.\nLà cái gì?', 'Bút sáp màu', '🖍️', 1],
  ['hoc', 'Mặt đen hay xanh,\nTreo trên tường lớp,\nCô viết phấn trắng lên.\nLà cái gì?', 'Bảng đen', 'bangden', 1],
  ['hoc', 'Bút chì cùn rồi,\nCho vào lỗ nhỏ,\nXoay xoay vài vòng, nhọn hoắt ngay.\nLà cái gì?', 'Gọt bút chì', 'gotbut', 1],
  ['hoc', 'Hai chân dang rộng,\nMột chân đứng yên,\nMột chân đi vòng, vẽ thành hình tròn.\nLà cái gì?', 'Com-pa', 'compa', 2],
  ['hoc', 'Mềm mềm dẻo dẻo,\nNặn con vật, nặn bông hoa,\nĐủ màu xanh đỏ.\nLà gì?', 'Đất nặn', 'datnan', 1],
  ['hoc', 'Trang giấy trắng tinh,\nCó dòng kẻ ô,\nBé tập viết chữ mỗi ngày.\nLà cái gì?', 'Quyển vở', '📒', 1],
  ['hoc', 'Có ngòi bằng kim loại,\nMực tím chảy ra,\nViết chữ nét thanh nét đậm.\nLà cái gì?', 'Bút máy', '🖋️', 2],
  ['hoc', 'Hình tam giác vuông,\nKẻ góc thật chuẩn,\nĐi cùng thước kẻ trong hộp bút.\nLà cái gì?', 'Ê-ke', '📐', 3],
  ['hoc', 'Hạt tròn trên que,\nGạt qua gạt lại,\nGiúp bé làm tính.\nLà cái gì?', 'Bàn tính', '🧮', 2],
  ['hoc', 'Quả bóng xanh lam,\nCó cả châu lục, đại dương,\nXoay vòng xem khắp thế giới.\nLà gì?', 'Quả địa cầu', '🌐', 2],
  ['hoc', 'Nhỏ xíu bằng kim loại,\nKẹp chặt giấy tờ,\nKhông cho trang nào bay mất.\nLà cái gì?', 'Cái kẹp giấy', '📎', 2],
  ['hoc', 'Có lông mềm mại,\nChấm vào màu nước,\nVẽ lên tranh đẹp.\nLà cái gì?', 'Bút lông', '🖌️', 1],
  // ---- Phương tiện bổ sung ----
  ['xe', 'Ba bánh chậm rãi,\nNgười đạp ngồi sau,\nChở khách dạo phố cổ.\nLà xe gì?', 'Xích lô', 'xichlo', 1],
  ['xe', 'Như quả bóng khổng lồ,\nPhía dưới có giỏ,\nLửa đẩy bay lên trời cao.\nLà gì?', 'Khinh khí cầu', 'khinhkhicau', 2],
  ['xe', 'Cánh tay dài vươn cao,\nNhấc vật nặng lên,\nĐứng ở công trường xây nhà.\nLà gì?', 'Cần cẩu', '🏗️', 1],
  ['xe', 'To như tòa nhà,\nNổi trên biển cả,\nChở hàng, chở khách đi xa.\nLà gì?', 'Tàu thủy', '🚢', 1],
  ['xe', 'Thùng to phía sau,\nChở gạch, chở cát,\nChạy khắp mọi nẻo đường.\nLà xe gì?', 'Xe tải', '🚚', 1],
  ['xe', 'Đèn xanh đèn đỏ trên nóc,\nCòi hú ò e,\nChú công an đi tuần tra.\nLà xe gì?', 'Xe cảnh sát', '🚓', 1],
  ['xe', 'Mũi nhọn, hai đầu,\nNhẹ nhàng mái chèo,\nLướt trên mặt sông.\nLà gì?', 'Con thuyền', '🛶', 1],
  ['xe', 'Treo trên dây cáp,\nĐưa người lên núi cao,\nNhìn xuống thấy rừng cây.\nLà gì?', 'Cáp treo', '🚡', 2],
  ['xe', 'Bánh xe to, hai càng,\nCày ruộng, kéo lúa,\nGiúp bác nông dân.\nLà xe gì?', 'Máy cày', '🚜', 1],
  // ---- Đố mẹo ----
  ['meo', 'Cái gì càng lấy đi\nthì lại càng to ra?', 'Cái hố', '🕳️', 2],
  ['meo', 'Thứ gì là của bạn,\nnhưng người khác lại dùng nhiều hơn bạn?', 'Cái tên', '📛', 2],
  ['meo', 'Trên bàn có 3 quả táo.\nBé lấy đi 2 quả.\nBé có mấy quả táo?', '2 quả', '🍎', 2],
  ['meo', 'Trong một năm,\ntháng nào có 28 ngày?', 'Tháng nào cũng có', '📅', 3],
  ['meo', 'Có 10 con chim đậu trên cành.\nBé vỗ tay thật to một cái.\nTrên cành còn mấy con?', 'Không còn con nào', '🕊️', 1],
  ['meo', 'Một cân sắt và một cân bông,\ncái nào nặng hơn?', 'Nặng bằng nhau', '⚖️', 2],
  ['meo', 'Bé đang chạy thi,\nvượt qua bạn đứng thứ hai.\nBé đang đứng thứ mấy?', 'Thứ hai', '🥈', 3],
  ['meo', 'Mẹ của Nam có ba người con:\nanh cả tên Một, chị hai tên Hai.\nNgười con thứ ba tên gì?', 'Nam', '👦', 2],
  ['meo', 'Cái gì có cổ\nmà không có đầu?', 'Cái chai', '🍾', 2],
  ['meo', 'Cái gì có chân\nmà chẳng bao giờ đi?', 'Cái bàn', '🪑', 1],
  ['meo', 'Cái gì có lưỡi\nmà không biết nói?', 'Con dao', '🔪', 2],
  ['meo', 'Cái gì có răng\nmà không bao giờ cắn?', 'Cái lược', '💇', 2],
  ['meo', 'Cái gì càng chia sẻ\nlại càng nhiều thêm?', 'Niềm vui', '😊', 2],
  ['meo', 'Cái gì cứ lớn lên mãi,\nchẳng bao giờ nhỏ lại?', 'Tuổi', '🎂', 2],
  ['meo', 'Một con vịt đi trước hai con vịt,\nmột con đi sau hai con vịt,\nmột con đi giữa hai con vịt.\nCó tất cả mấy con vịt?', '3 con', '🦆', 3],
  ['meo', 'Con gì khi đứng thì thấp,\nkhi ngồi lại cao hơn?', 'Con chó', '🐕', 2],
  ['meo', 'Hai người cha và hai người con đi câu,\nmỗi người câu được một con cá,\nmà chỉ có 3 con cá. Vì sao?', 'Ông, bố và con', '👴', 3],
  ['meo', 'Cái gì chạy suốt ngày\nmà chẳng có chân?', 'Dòng nước', '💧', 2],
  ['meo', 'Cái gì đen khi mua về,\nđỏ khi đang dùng,\nxám trắng khi bỏ đi?', 'Cục than', '🔥', 3],
  ['meo', 'Cái gì luôn ở phía trước\nmà ta chẳng bao giờ nhìn thấy?', 'Tương lai', '🔮', 3],
  ['meo', 'Cái gì càng lau\nthì lại càng ướt?', 'Cái khăn', '🧻', 2],
  ['meo', 'Ở đâu "thứ Năm"\nlại đứng trước "thứ Tư"?', 'Trong từ điển', '📖', 3],
  ['meo', 'Cái gì gãy ngay\nkhi bạn vừa gọi tên nó?', 'Sự im lặng', '🤫', 3],
  ['meo', 'Nước gì\nkhông uống được?', 'Nước ngoài', '🌏', 2],
  ['meo', 'Con gì đập thì sống,\nkhông đập thì chết?', 'Con tim', '🫀', 3]
];
const RCAT = { vat: ['🐾', 'Con vật'], cay: ['🌳', 'Cây, hoa, quả'], do: ['🧸', 'Đồ vật'], hoc: ['✏️', 'Đồ dùng học tập'], nghe: ['👷', 'Nghề nghiệp'], tn: ['🌈', 'Thiên nhiên'], ct: ['🧍', 'Cơ thể'], xe: ['🚗', 'Phương tiện'], vn: ['🇻🇳', 'Quê hương'], meo: ['💡', 'Đố mẹo'] };
const RCOL = { vat: '#ffd8a8', cay: '#d3f9d8', do: '#d0ebff', hoc: '#e3fafc', nghe: '#fff0f6', tn: '#fff3bf', ct: '#ffe3e3', xe: '#e5dbff', vn: '#ffc9c9', meo: '#ffec99' };
const rid = r => RIDDLES.indexOf(r) + 1;
const riddleAns = r => `Đáp án là: ${r[2]}.`;
const riddleRight = r => `Đúng rồi! Đáp án là: ${r[2]}.`;
const rdone = () => store.get('rdone', {});

act({ id: 'riddles', zone: 'B', brain: 'LR', ages: [1, 3], ic: '❓', name: 'Đố vui trí tuệ', sub: `${RIDDLES.length} câu đố có tranh và đáp án`,
  run() {
    const tok = ++screenTok, me = this; played(me.id);
    const avail = () => RIDDLES.filter(r => r[4] <= AGE());
    function menu() {
      const done = rdone(); const A = avail();
      $('#app').innerHTML = `<div class="rmenu">
        <div class="rcover pop-in">${Mascot.html('mid')}<div><h2>Đố vui trí tuệ</h2><p>✅ ${A.filter(r => done[rid(r)]).length} / ${A.length} câu</p></div><span class="mag">🔍</span></div>
        <div class="rcats">${Object.entries(RCAT).map(([k, [e, n]], i) => { const L = A.filter(r => r[0] === k); if (!L.length) return '';
          return `<button class="rcat pop-in" style="--bg:${RCOL[k]};animation-delay:${i * 60}ms" data-k="${k}"><span class="e">${e}</span><b>${n}</b><small>${L.filter(r => done[rid(r)]).length}/${L.length}</small></button>`; }).join('')}
          <button class="rcat pop-in mix" data-k="all"><span class="e">🎲</span><b>Trộn tất cả</b><small>${A.length} câu</small></button></div>
        <div class="row"><button class="btn blue" id="book">📖 Sổ câu đố & đáp án</button></div></div>`;
      $$('.rcat').forEach(b => b.onclick = () => play(b.dataset.k)); $('#book').onclick = () => book('all');
    }
    function play(cat) {
      const done = rdone(); let pool = avail().filter(r => cat === 'all' || r[0] === cat);
      const fresh = pool.filter(r => !done[rid(r)]); const list = shuffle(fresh.length >= 8 ? fresh : pool).slice(0, 8);
      let i = 0, score = 0;
      const one = () => {
        if (!alive(tok)) return; if (i >= list.length) return finish(me, score, list.length);
        const R = list[i]; const [c, q, ans, ic] = R; const same = RIDDLES.filter(x => x !== R && (x[0] === c || (c === 'meo' ? false : x[0] !== 'meo' && x[0] !== 'vn')) && x[2] !== ans);
        const n = byAge(3, 4, 4); const opts = shuffle([R, ...sample(c === 'meo' || c === 'vn' ? RIDDLES.filter(x => x[0] === c && x !== R) : same.filter(x => x[0] === c).length >= n - 1 ? same.filter(x => x[0] === c) : same, n - 1)]);
        const textOnly = c === 'meo' || (c === 'vn' && AGE() > 1);
        $('#app').innerHTML = `<div class="rcard-wrap"><div class="dots">${list.map((_, k) => `<span class="dot ${k < i ? 'done' : k === i ? 'now' : ''}"></span>`).join('')}</div>
          <div class="rpage pop-in" style="--bg:${RCOL[c]}"><span class="rno">${String(rid(R)).padStart(3, '0')}</span><span class="rtag">${RCAT[c][0]} ${RCAT[c][1]}</span>
            <div class="rbody"><div class="rbubble">${q.replace(/\n/g, '<br>')}</div><div class="rpic" id="rp"><span class="qm">?</span><span class="ans">${I(ic)}</span></div></div>
            <div class="ranswer" id="ra">${ans}</div></div>
          <div class="opts cols${n} ropts">${opts.map((o, k) => `<button class="opt pop-in" style="animation-delay:${k * 80}ms" data-k="${k}">${textOnly ? `<span class="lb big2">${o[2]}</span>` : `<span class="ic">${I(o[3])}</span>${AGE() > 1 ? `<span class="lb">${o[2]}</span>` : ''}`}</button>`).join('')}</div>
          <div class="row"><button class="icon-btn" id="rs">🔊</button><button class="icon-btn" id="rh">💡</button><button class="icon-btn" id="rx">👀</button><button class="icon-btn" id="rmenu">📚</button></div></div>`;
        const btns = $$('.ropts .opt'); const good = btns[opts.indexOf(R)]; let tries = 0, hinted = false;
        const reveal = () => { $('#rp').classList.add('flip'); $('#ra').classList.add('show'); };
        const readQ = () => Voice.say(q); $('#rs').onclick = readQ; Voice.introPending ? Voice.say(Voice.introPending, q).then(() => {}) : readQ(); Voice.introPending = null;
        $('#rh').onclick = () => { // bỏ bớt một đáp án sai
          const wrong = btns.filter(b => b !== good && !b.disabled); if (wrong.length > 1) { const w = pick(wrong); w.disabled = true; w.classList.add('used'); hinted = true; sfx.flip(); } else Hand.tap(good, 1); };
        $('#rx').onclick = () => { hinted = true; reveal(); Hand.tap(good, 2); Voice.say(riddleAns(R)); };
        $('#rmenu').onclick = menu;
        if (i === 0 && firstTime(me.id)) setTimeout(() => alive(tok) && Hand.sweep(btns), 900);
        btns.forEach(b => b.onclick = async () => {
          if (b.disabled) return; Hand.stop();
          if (b === good) { btns.forEach(x => x.disabled = true); b.classList.add('right'); reveal(); sfx.ok(); Confetti.at($('#rp'), 50); Mascot.mood('happy'); const said = Voice.say(riddleRight(R));
            const ok = !tries && !hinted; const d = rdone(); d[rid(R)] = 1; store.set('rdone', d); stat(me.id, ok); if (ok) { score++; addStar(1, me.brain); }
            await Promise.race([said, sleep(6000)]); await sleep(900); i++; one(); }
          else { tries++; b.classList.add('wrong'); b.disabled = true; sfx.bad(); Voice.retry(); if (tries >= 2) Hand.tap(good, 2); }
        });
      };
      one();
    }
    function book(cat) {
      const done = rdone(); const A = avail().filter(r => cat === 'all' || r[0] === cat);
      $('#app').innerHTML = `<div class="rbook"><div class="row rtabs"><button class="btn ${cat === 'all' ? 'sel' : ''}" data-k="all">Tất cả</button>${Object.entries(RCAT).map(([k, [e]]) => `<button class="btn ${cat === k ? 'sel' : ''}" data-k="${k}">${e}</button>`).join('')}<button class="btn grey" id="bk">⬅️</button></div>
        <p class="mut">Bố mẹ đọc câu đố cho bé, chạm vào ô để xem đáp án.</p>
        <div class="rlist">${A.map(r => `<div class="ritem" style="--bg:${RCOL[r[0]]}"><span class="rno">${String(rid(r)).padStart(3, '0')}</span><div class="rq">${r[1].replace(/\n/g, '<br>')}</div><button class="rshow">${done[rid(r)] ? '✅ ' : ''}Xem đáp án</button><div class="ra2">${I(r[3])} <b>${r[2]}</b></div></div>`).join('')}</div></div>`;
      $$('.rtabs .btn[data-k]').forEach(b => b.onclick = () => book(b.dataset.k)); $('#bk').onclick = menu;
      $$('.rshow').forEach(b => b.onclick = () => { b.parentElement.classList.add('open'); sfx.flip(); const r = A[$$('.ritem').indexOf(b.parentElement)]; Voice.say(riddleAns(r)); });
      $$('.rq').forEach((q, k) => q.onclick = () => Voice.say(A[k][1]));
    }
    menu();
  } });
