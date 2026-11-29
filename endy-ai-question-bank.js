// ENDY AI | 300 questions + 100 scenarios | correctIndex is zero-based
const ENDY_BANK = {
  "version": "1.0",
  "topics": {
    "water": "Phòng chống đuối nước",
    "fire": "PCCC và thoát hiểm",
    "bullying": "Phòng chống bạo lực học đường và xâm hại",
    "drugs": "Phòng chống tệ nạn ma túy"
  },
  "questions": [
    {
      "id": "Q-water-01-A",
      "topic": "water",
      "question": "Bạn rủ bơi ở ao vắng. Em nên làm gì?",
      "options": [
        "Đi bơi cùng bạn nhỏ mà không báo ai",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Bơi thử sát bờ",
        "Từ chối và chọn nơi bơi có người giám sát"
      ],
      "correctIndex": 3,
      "explanation": "Ao vắng có thể sâu bất ngờ và không có người cứu hộ.",
      "difficulty": "easy"
    },
    {
      "id": "Q-water-01-B",
      "topic": "water",
      "question": "Bạn rủ bơi ở ao vắng. Vì sao cách xử lý sau phù hợp: từ chối và chọn nơi bơi có người giám sát?",
      "options": [
        "Ao vắng có thể sâu bất ngờ và không có người cứu hộ.",
        "Trẻ nhỏ có thể đuối nước ngay trong vật chứa nước.",
        "Mặt đường trơn làm tăng nguy cơ ngã xuống nước.",
        "Giếng hở có nguy cơ ngã và mắc kẹt."
      ],
      "correctIndex": 0,
      "explanation": "Ao vắng có thể sâu bất ngờ và không có người cứu hộ.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-01-C",
      "topic": "water",
      "question": "Bạn rủ bơi ở ao vắng. Hành động nào KHÔNG an toàn?",
      "options": [
        "Bơi thử sát bờ",
        "Từ chối và chọn nơi bơi có người giám sát",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể"
      ],
      "correctIndex": 0,
      "explanation": "Ao vắng có thể sâu bất ngờ và không có người cứu hộ.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-02-A",
      "topic": "water",
      "question": "Đi thuyền qua sông. Em nên làm gì?",
      "options": [
        "Đợi thuyền gặp sự cố mới mặc",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Chỉ cầm áo phao trên tay",
        "Mặc áo phao đúng kích cỡ và cài khóa"
      ],
      "correctIndex": 3,
      "explanation": "Áo phao được mặc đúng cách giúp nổi khi rơi xuống nước.",
      "difficulty": "easy"
    },
    {
      "id": "Q-water-02-B",
      "topic": "water",
      "question": "Đi thuyền qua sông. Vì sao cách xử lý sau phù hợp: mặc áo phao đúng kích cỡ và cài khóa?",
      "options": [
        "Vùng được quản lý giúp giảm nguy cơ gặp dòng chảy nguy hiểm.",
        "Bờ trơn và nước sâu có thể gây ngã.",
        "Áo phao được mặc đúng cách giúp nổi khi rơi xuống nước.",
        "Nước lũ có dòng chảy mạnh và vật cản khó thấy."
      ],
      "correctIndex": 2,
      "explanation": "Áo phao được mặc đúng cách giúp nổi khi rơi xuống nước.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-02-C",
      "topic": "water",
      "question": "Đi thuyền qua sông. Hành động nào KHÔNG an toàn?",
      "options": [
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Mặc áo phao đúng kích cỡ và cài khóa",
        "Chỉ cầm áo phao trên tay",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần"
      ],
      "correctIndex": 2,
      "explanation": "Áo phao được mặc đúng cách giúp nổi khi rơi xuống nước.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-03-A",
      "topic": "water",
      "question": "Thấy bạn chìm dưới nước. Em nên làm gì?",
      "options": [
        "Nhảy xuống cứu ngay",
        "Hô cứu, gọi người lớn và 112 hoặc 115, đưa vật nổi từ nơi an toàn",
        "Đứng sát mép nước kéo bạn bằng tay",
        "Không tìm trợ giúp dù tình huống nguy hiểm"
      ],
      "correctIndex": 1,
      "explanation": "Cứu từ vị trí an toàn tránh phát sinh thêm nạn nhân.",
      "difficulty": "easy"
    },
    {
      "id": "Q-water-03-B",
      "topic": "water",
      "question": "Thấy bạn chìm dưới nước. Vì sao cách xử lý sau phù hợp: hô cứu, gọi người lớn và 112 hoặc 115, đưa vật nổi từ nơi an toàn?",
      "options": [
        "Hồi sức kịp thời quan trọng hơn việc cố đổ nước ra.",
        "Người hướng dẫn giúp phát hiện nguy hiểm và hỗ trợ.",
        "Cứu từ vị trí an toàn tránh phát sinh thêm nạn nhân.",
        "Mệt mỏi làm giảm khả năng giữ nổi."
      ],
      "correctIndex": 2,
      "explanation": "Cứu từ vị trí an toàn tránh phát sinh thêm nạn nhân.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-03-C",
      "topic": "water",
      "question": "Thấy bạn chìm dưới nước. Hành động nào KHÔNG an toàn?",
      "options": [
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Nhảy xuống cứu ngay",
        "Hô cứu, gọi người lớn và 112 hoặc 115, đưa vật nổi từ nơi an toàn",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần"
      ],
      "correctIndex": 1,
      "explanation": "Cứu từ vị trí an toàn tránh phát sinh thêm nạn nhân.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-04-A",
      "topic": "water",
      "question": "Bơi ở hồ có biển cấm. Em nên làm gì?",
      "options": [
        "Không xuống nước",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Bơi nhanh rồi lên",
        "Chỉ bơi khi không có ai nhìn"
      ],
      "correctIndex": 0,
      "explanation": "Biển cấm cảnh báo nguy cơ mất an toàn.",
      "difficulty": "easy"
    },
    {
      "id": "Q-water-04-B",
      "topic": "water",
      "question": "Bơi ở hồ có biển cấm. Vì sao cách xử lý sau phù hợp: không xuống nước?",
      "options": [
        "Khó thở sau sự cố dưới nước cần đánh giá y tế khẩn cấp.",
        "Phao đồ chơi không thay thế áo phao cứu sinh.",
        "Thi nín thở có thể gây mất ý thức dưới nước.",
        "Biển cấm cảnh báo nguy cơ mất an toàn."
      ],
      "correctIndex": 3,
      "explanation": "Biển cấm cảnh báo nguy cơ mất an toàn.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-04-C",
      "topic": "water",
      "question": "Bơi ở hồ có biển cấm. Hành động nào KHÔNG an toàn?",
      "options": [
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Không xuống nước",
        "Bơi nhanh rồi lên"
      ],
      "correctIndex": 3,
      "explanation": "Biển cấm cảnh báo nguy cơ mất an toàn.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-05-A",
      "topic": "water",
      "question": "Trời có sấm sét khi đang bơi. Em nên làm gì?",
      "options": [
        "Rời nước và tìm nơi trú an toàn",
        "Tiếp tục bơi",
        "Trú dưới cây cao cạnh hồ",
        "Không tìm trợ giúp dù tình huống nguy hiểm"
      ],
      "correctIndex": 0,
      "explanation": "Sét có thể gây nguy hiểm ở vùng nước và nơi trống trải.",
      "difficulty": "easy"
    },
    {
      "id": "Q-water-05-B",
      "topic": "water",
      "question": "Trời có sấm sét khi đang bơi. Vì sao cách xử lý sau phù hợp: rời nước và tìm nơi trú an toàn?",
      "options": [
        "Tuân thủ nội quy giảm va chạm và tai nạn.",
        "Kế hoạch giám sát giúp phát hiện và ngăn tai nạn.",
        "Kéo chân có thể khiến người khác mất khả năng nổi.",
        "Sét có thể gây nguy hiểm ở vùng nước và nơi trống trải."
      ],
      "correctIndex": 3,
      "explanation": "Sét có thể gây nguy hiểm ở vùng nước và nơi trống trải.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-05-C",
      "topic": "water",
      "question": "Trời có sấm sét khi đang bơi. Hành động nào KHÔNG an toàn?",
      "options": [
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Tiếp tục bơi",
        "Rời nước và tìm nơi trú an toàn"
      ],
      "correctIndex": 2,
      "explanation": "Sét có thể gây nguy hiểm ở vùng nước và nơi trống trải.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-06-A",
      "topic": "water",
      "question": "Chân bị chuột rút khi bơi. Em nên làm gì?",
      "options": [
        "Vùng vẫy thật mạnh",
        "Cố lặn xuống đáy",
        "Bình tĩnh, cố nổi và ra hiệu cầu cứu",
        "Không tìm trợ giúp dù tình huống nguy hiểm"
      ],
      "correctIndex": 2,
      "explanation": "Giữ nổi và gọi trợ giúp giúp giảm nguy cơ kiệt sức.",
      "difficulty": "easy"
    },
    {
      "id": "Q-water-06-B",
      "topic": "water",
      "question": "Chân bị chuột rút khi bơi. Vì sao cách xử lý sau phù hợp: bình tĩnh, cố nổi và ra hiệu cầu cứu?",
      "options": [
        "Giữ nổi và gọi trợ giúp giúp giảm nguy cơ kiệt sức.",
        "Đáy nông hoặc vật cản có thể gây chấn thương.",
        "Trẻ nhỏ có thể đuối nước ngay trong vật chứa nước.",
        "Cống hở có thể hút hoặc làm người ngã xuống."
      ],
      "correctIndex": 0,
      "explanation": "Giữ nổi và gọi trợ giúp giúp giảm nguy cơ kiệt sức.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-06-C",
      "topic": "water",
      "question": "Chân bị chuột rút khi bơi. Hành động nào KHÔNG an toàn?",
      "options": [
        "Vùng vẫy thật mạnh",
        "Bình tĩnh, cố nổi và ra hiệu cầu cứu",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần"
      ],
      "correctIndex": 0,
      "explanation": "Giữ nổi và gọi trợ giúp giúp giảm nguy cơ kiệt sức.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-07-A",
      "topic": "water",
      "question": "Bị dòng nước cuốn xa bờ biển. Em nên làm gì?",
      "options": [
        "Lặn sâu để tránh dòng",
        "Giữ nổi, gọi cứu hộ, nếu đủ sức bơi song song bờ để thoát dòng chảy xa bờ",
        "Cố bơi ngược dòng bằng mọi giá",
        "Không tìm trợ giúp dù tình huống nguy hiểm"
      ],
      "correctIndex": 1,
      "explanation": "Chống dòng trực diện dễ làm kiệt sức.",
      "difficulty": "easy"
    },
    {
      "id": "Q-water-07-B",
      "topic": "water",
      "question": "Bị dòng nước cuốn xa bờ biển. Vì sao cách xử lý sau phù hợp: giữ nổi, gọi cứu hộ, nếu đủ sức bơi song song bờ để thoát dòng chảy xa bờ?",
      "options": [
        "Ao vắng có thể sâu bất ngờ và không có người cứu hộ.",
        "Chống dòng trực diện dễ làm kiệt sức.",
        "Mặt đường trơn làm tăng nguy cơ ngã xuống nước.",
        "Nước lũ có dòng chảy mạnh và vật cản khó thấy."
      ],
      "correctIndex": 1,
      "explanation": "Chống dòng trực diện dễ làm kiệt sức.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-07-C",
      "topic": "water",
      "question": "Bị dòng nước cuốn xa bờ biển. Hành động nào KHÔNG an toàn?",
      "options": [
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Giữ nổi, gọi cứu hộ, nếu đủ sức bơi song song bờ để thoát dòng chảy xa bờ",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Cố bơi ngược dòng bằng mọi giá"
      ],
      "correctIndex": 3,
      "explanation": "Chống dòng trực diện dễ làm kiệt sức.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-08-A",
      "topic": "water",
      "question": "Đi qua cầu tràn đang ngập. Em nên làm gì?",
      "options": [
        "Không vượt qua và tìm đường an toàn",
        "Lội thử để đo độ sâu",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Đi theo xe phía trước"
      ],
      "correctIndex": 0,
      "explanation": "Nước chảy có thể cuốn người dù nhìn có vẻ nông.",
      "difficulty": "easy"
    },
    {
      "id": "Q-water-08-B",
      "topic": "water",
      "question": "Đi qua cầu tràn đang ngập. Vì sao cách xử lý sau phù hợp: không vượt qua và tìm đường an toàn?",
      "options": [
        "Nước chảy có thể cuốn người dù nhìn có vẻ nông.",
        "Vùng được quản lý giúp giảm nguy cơ gặp dòng chảy nguy hiểm.",
        "Hồi sức kịp thời quan trọng hơn việc cố đổ nước ra.",
        "Áo phao được mặc đúng cách giúp nổi khi rơi xuống nước."
      ],
      "correctIndex": 0,
      "explanation": "Nước chảy có thể cuốn người dù nhìn có vẻ nông.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-08-C",
      "topic": "water",
      "question": "Đi qua cầu tràn đang ngập. Hành động nào KHÔNG an toàn?",
      "options": [
        "Không vượt qua và tìm đường an toàn",
        "Lội thử để đo độ sâu",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể"
      ],
      "correctIndex": 1,
      "explanation": "Nước chảy có thể cuốn người dù nhìn có vẻ nông.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-09-A",
      "topic": "water",
      "question": "Chơi gần giếng không có nắp. Em nên làm gì?",
      "options": [
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Thả bạn xuống lấy đồ",
        "Cúi sát miệng giếng",
        "Rời xa và báo người lớn"
      ],
      "correctIndex": 3,
      "explanation": "Giếng hở có nguy cơ ngã và mắc kẹt.",
      "difficulty": "easy"
    },
    {
      "id": "Q-water-09-B",
      "topic": "water",
      "question": "Chơi gần giếng không có nắp. Vì sao cách xử lý sau phù hợp: rời xa và báo người lớn?",
      "options": [
        "Khó thở sau sự cố dưới nước cần đánh giá y tế khẩn cấp.",
        "Mệt mỏi làm giảm khả năng giữ nổi.",
        "Giếng hở có nguy cơ ngã và mắc kẹt.",
        "Cứu từ vị trí an toàn tránh phát sinh thêm nạn nhân."
      ],
      "correctIndex": 2,
      "explanation": "Giếng hở có nguy cơ ngã và mắc kẹt.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-09-C",
      "topic": "water",
      "question": "Chơi gần giếng không có nắp. Hành động nào KHÔNG an toàn?",
      "options": [
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Rời xa và báo người lớn",
        "Cúi sát miệng giếng",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể"
      ],
      "correctIndex": 2,
      "explanation": "Giếng hở có nguy cơ ngã và mắc kẹt.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-10-A",
      "topic": "water",
      "question": "Đồ chơi rơi xuống ao. Em nên làm gì?",
      "options": [
        "Nhờ người lớn xử lý",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Nhoài người qua bờ trơn",
        "Tự lội xuống lấy"
      ],
      "correctIndex": 0,
      "explanation": "Bờ trơn và nước sâu có thể gây ngã.",
      "difficulty": "easy"
    },
    {
      "id": "Q-water-10-B",
      "topic": "water",
      "question": "Đồ chơi rơi xuống ao. Vì sao cách xử lý sau phù hợp: nhờ người lớn xử lý?",
      "options": [
        "Kế hoạch giám sát giúp phát hiện và ngăn tai nạn.",
        "Bờ trơn và nước sâu có thể gây ngã.",
        "Biển cấm cảnh báo nguy cơ mất an toàn.",
        "Phao đồ chơi không thay thế áo phao cứu sinh."
      ],
      "correctIndex": 1,
      "explanation": "Bờ trơn và nước sâu có thể gây ngã.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-10-C",
      "topic": "water",
      "question": "Đồ chơi rơi xuống ao. Hành động nào KHÔNG an toàn?",
      "options": [
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Nhờ người lớn xử lý",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Tự lội xuống lấy"
      ],
      "correctIndex": 3,
      "explanation": "Bờ trơn và nước sâu có thể gây ngã.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-11-A",
      "topic": "water",
      "question": "Mới học bơi. Em nên làm gì?",
      "options": [
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Tập nín thở một mình dưới nước",
        "Học với giáo viên tại nơi an toàn",
        "Tự tập ở sông"
      ],
      "correctIndex": 2,
      "explanation": "Người hướng dẫn giúp phát hiện nguy hiểm và hỗ trợ.",
      "difficulty": "easy"
    },
    {
      "id": "Q-water-11-B",
      "topic": "water",
      "question": "Mới học bơi. Vì sao cách xử lý sau phù hợp: học với giáo viên tại nơi an toàn?",
      "options": [
        "Người hướng dẫn giúp phát hiện nguy hiểm và hỗ trợ.",
        "Kéo chân có thể khiến người khác mất khả năng nổi.",
        "Sét có thể gây nguy hiểm ở vùng nước và nơi trống trải.",
        "Cống hở có thể hút hoặc làm người ngã xuống."
      ],
      "correctIndex": 0,
      "explanation": "Người hướng dẫn giúp phát hiện nguy hiểm và hỗ trợ.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-11-C",
      "topic": "water",
      "question": "Mới học bơi. Hành động nào KHÔNG an toàn?",
      "options": [
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Tự tập ở sông",
        "Học với giáo viên tại nơi an toàn"
      ],
      "correctIndex": 2,
      "explanation": "Người hướng dẫn giúp phát hiện nguy hiểm và hỗ trợ.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-12-A",
      "topic": "water",
      "question": "Bạn thách thi nín thở dưới nước. Em nên làm gì?",
      "options": [
        "Thở nhanh nhiều lần trước khi lặn",
        "Từ chối trò chơi",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Cố nhịn thở lâu nhất"
      ],
      "correctIndex": 1,
      "explanation": "Thi nín thở có thể gây mất ý thức dưới nước.",
      "difficulty": "easy"
    },
    {
      "id": "Q-water-12-B",
      "topic": "water",
      "question": "Bạn thách thi nín thở dưới nước. Vì sao cách xử lý sau phù hợp: từ chối trò chơi?",
      "options": [
        "Giữ nổi và gọi trợ giúp giúp giảm nguy cơ kiệt sức.",
        "Trẻ nhỏ có thể đuối nước ngay trong vật chứa nước.",
        "Thi nín thở có thể gây mất ý thức dưới nước.",
        "Ao vắng có thể sâu bất ngờ và không có người cứu hộ."
      ],
      "correctIndex": 2,
      "explanation": "Thi nín thở có thể gây mất ý thức dưới nước.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-12-C",
      "topic": "water",
      "question": "Bạn thách thi nín thở dưới nước. Hành động nào KHÔNG an toàn?",
      "options": [
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Cố nhịn thở lâu nhất",
        "Từ chối trò chơi"
      ],
      "correctIndex": 2,
      "explanation": "Thi nín thở có thể gây mất ý thức dưới nước.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-13-A",
      "topic": "water",
      "question": "Bể bơi đông người. Em nên làm gì?",
      "options": [
        "Nhảy vào chỗ đông người",
        "Tuân thủ nội quy và quan sát vị trí cứu hộ",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Xô đẩy nhau"
      ],
      "correctIndex": 1,
      "explanation": "Tuân thủ nội quy giảm va chạm và tai nạn.",
      "difficulty": "easy"
    },
    {
      "id": "Q-water-13-B",
      "topic": "water",
      "question": "Bể bơi đông người. Vì sao cách xử lý sau phù hợp: tuân thủ nội quy và quan sát vị trí cứu hộ?",
      "options": [
        "Áo phao được mặc đúng cách giúp nổi khi rơi xuống nước.",
        "Chống dòng trực diện dễ làm kiệt sức.",
        "Nước lũ có dòng chảy mạnh và vật cản khó thấy.",
        "Tuân thủ nội quy giảm va chạm và tai nạn."
      ],
      "correctIndex": 3,
      "explanation": "Tuân thủ nội quy giảm va chạm và tai nạn.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-13-C",
      "topic": "water",
      "question": "Bể bơi đông người. Hành động nào KHÔNG an toàn?",
      "options": [
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Tuân thủ nội quy và quan sát vị trí cứu hộ",
        "Xô đẩy nhau"
      ],
      "correctIndex": 3,
      "explanation": "Tuân thủ nội quy giảm va chạm và tai nạn.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-14-A",
      "topic": "water",
      "question": "Không biết độ sâu của nước. Em nên làm gì?",
      "options": [
        "Không nhảy hoặc lặn đầu xuống",
        "Nhảy đầu trước",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Nhờ bạn thử nhảy trước"
      ],
      "correctIndex": 0,
      "explanation": "Đáy nông hoặc vật cản có thể gây chấn thương.",
      "difficulty": "easy"
    },
    {
      "id": "Q-water-14-B",
      "topic": "water",
      "question": "Không biết độ sâu của nước. Vì sao cách xử lý sau phù hợp: không nhảy hoặc lặn đầu xuống?",
      "options": [
        "Cứu từ vị trí an toàn tránh phát sinh thêm nạn nhân.",
        "Đáy nông hoặc vật cản có thể gây chấn thương.",
        "Hồi sức kịp thời quan trọng hơn việc cố đổ nước ra.",
        "Nước chảy có thể cuốn người dù nhìn có vẻ nông."
      ],
      "correctIndex": 1,
      "explanation": "Đáy nông hoặc vật cản có thể gây chấn thương.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-14-C",
      "topic": "water",
      "question": "Không biết độ sâu của nước. Hành động nào KHÔNG an toàn?",
      "options": [
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Nhảy đầu trước",
        "Không nhảy hoặc lặn đầu xuống",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể"
      ],
      "correctIndex": 1,
      "explanation": "Đáy nông hoặc vật cản có thể gây chấn thương.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-15-A",
      "topic": "water",
      "question": "Đường ven kênh trơn sau mưa. Em nên làm gì?",
      "options": [
        "Đi xa mép kênh",
        "Chạy sát bờ",
        "Đùa giỡn đẩy nhau",
        "Không tìm trợ giúp dù tình huống nguy hiểm"
      ],
      "correctIndex": 0,
      "explanation": "Mặt đường trơn làm tăng nguy cơ ngã xuống nước.",
      "difficulty": "easy"
    },
    {
      "id": "Q-water-15-B",
      "topic": "water",
      "question": "Đường ven kênh trơn sau mưa. Vì sao cách xử lý sau phù hợp: đi xa mép kênh?",
      "options": [
        "Khó thở sau sự cố dưới nước cần đánh giá y tế khẩn cấp.",
        "Mặt đường trơn làm tăng nguy cơ ngã xuống nước.",
        "Biển cấm cảnh báo nguy cơ mất an toàn.",
        "Giếng hở có nguy cơ ngã và mắc kẹt."
      ],
      "correctIndex": 1,
      "explanation": "Mặt đường trơn làm tăng nguy cơ ngã xuống nước.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-15-C",
      "topic": "water",
      "question": "Đường ven kênh trơn sau mưa. Hành động nào KHÔNG an toàn?",
      "options": [
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Đi xa mép kênh",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Chạy sát bờ"
      ],
      "correctIndex": 3,
      "explanation": "Mặt đường trơn làm tăng nguy cơ ngã xuống nước.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-16-A",
      "topic": "water",
      "question": "Đi chơi biển cùng gia đình. Em nên làm gì?",
      "options": [
        "Bơi vượt phao giới hạn",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Bơi ở vùng có cờ cảnh báo nguy hiểm",
        "Bơi trong vùng được phép và có cứu hộ"
      ],
      "correctIndex": 3,
      "explanation": "Vùng được quản lý giúp giảm nguy cơ gặp dòng chảy nguy hiểm.",
      "difficulty": "easy"
    },
    {
      "id": "Q-water-16-B",
      "topic": "water",
      "question": "Đi chơi biển cùng gia đình. Vì sao cách xử lý sau phù hợp: bơi trong vùng được phép và có cứu hộ?",
      "options": [
        "Kế hoạch giám sát giúp phát hiện và ngăn tai nạn.",
        "Vùng được quản lý giúp giảm nguy cơ gặp dòng chảy nguy hiểm.",
        "Sét có thể gây nguy hiểm ở vùng nước và nơi trống trải.",
        "Bờ trơn và nước sâu có thể gây ngã."
      ],
      "correctIndex": 1,
      "explanation": "Vùng được quản lý giúp giảm nguy cơ gặp dòng chảy nguy hiểm.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-16-C",
      "topic": "water",
      "question": "Đi chơi biển cùng gia đình. Hành động nào KHÔNG an toàn?",
      "options": [
        "Bơi trong vùng được phép và có cứu hộ",
        "Bơi vượt phao giới hạn",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể"
      ],
      "correctIndex": 1,
      "explanation": "Vùng được quản lý giúp giảm nguy cơ gặp dòng chảy nguy hiểm.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-17-A",
      "topic": "water",
      "question": "Em thấy mệt khi bơi. Em nên làm gì?",
      "options": [
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Giấu tình trạng mệt",
        "Dừng bơi, lên bờ nghỉ hoặc gọi hỗ trợ",
        "Cố bơi thêm nhiều vòng"
      ],
      "correctIndex": 2,
      "explanation": "Mệt mỏi làm giảm khả năng giữ nổi.",
      "difficulty": "easy"
    },
    {
      "id": "Q-water-17-B",
      "topic": "water",
      "question": "Em thấy mệt khi bơi. Vì sao cách xử lý sau phù hợp: dừng bơi, lên bờ nghỉ hoặc gọi hỗ trợ?",
      "options": [
        "Mệt mỏi làm giảm khả năng giữ nổi.",
        "Giữ nổi và gọi trợ giúp giúp giảm nguy cơ kiệt sức.",
        "Cống hở có thể hút hoặc làm người ngã xuống.",
        "Người hướng dẫn giúp phát hiện nguy hiểm và hỗ trợ."
      ],
      "correctIndex": 0,
      "explanation": "Mệt mỏi làm giảm khả năng giữ nổi.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-17-C",
      "topic": "water",
      "question": "Em thấy mệt khi bơi. Hành động nào KHÔNG an toàn?",
      "options": [
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Dừng bơi, lên bờ nghỉ hoặc gọi hỗ trợ",
        "Cố bơi thêm nhiều vòng",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể"
      ],
      "correctIndex": 2,
      "explanation": "Mệt mỏi làm giảm khả năng giữ nổi.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-18-A",
      "topic": "water",
      "question": "Phao đồ chơi bị xì hơi. Em nên làm gì?",
      "options": [
        "Ra khỏi nước và báo người lớn",
        "Bơi ra vùng sâu",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Tiếp tục dựa vào phao"
      ],
      "correctIndex": 0,
      "explanation": "Phao đồ chơi không thay thế áo phao cứu sinh.",
      "difficulty": "easy"
    },
    {
      "id": "Q-water-18-B",
      "topic": "water",
      "question": "Phao đồ chơi bị xì hơi. Vì sao cách xử lý sau phù hợp: ra khỏi nước và báo người lớn?",
      "options": [
        "Phao đồ chơi không thay thế áo phao cứu sinh.",
        "Chống dòng trực diện dễ làm kiệt sức.",
        "Ao vắng có thể sâu bất ngờ và không có người cứu hộ.",
        "Thi nín thở có thể gây mất ý thức dưới nước."
      ],
      "correctIndex": 0,
      "explanation": "Phao đồ chơi không thay thế áo phao cứu sinh.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-18-C",
      "topic": "water",
      "question": "Phao đồ chơi bị xì hơi. Hành động nào KHÔNG an toàn?",
      "options": [
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Ra khỏi nước và báo người lớn",
        "Tiếp tục dựa vào phao",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể"
      ],
      "correctIndex": 2,
      "explanation": "Phao đồ chơi không thay thế áo phao cứu sinh.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-19-A",
      "topic": "water",
      "question": "Bạn đùa kéo chân dưới nước. Em nên làm gì?",
      "options": [
        "Kéo chân bạn lại",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Yêu cầu dừng và báo người giám sát",
        "Coi là trò chơi vô hại"
      ],
      "correctIndex": 2,
      "explanation": "Kéo chân có thể khiến người khác mất khả năng nổi.",
      "difficulty": "easy"
    },
    {
      "id": "Q-water-19-B",
      "topic": "water",
      "question": "Bạn đùa kéo chân dưới nước. Vì sao cách xử lý sau phù hợp: yêu cầu dừng và báo người giám sát?",
      "options": [
        "Tuân thủ nội quy giảm va chạm và tai nạn.",
        "Nước chảy có thể cuốn người dù nhìn có vẻ nông.",
        "Kéo chân có thể khiến người khác mất khả năng nổi.",
        "Áo phao được mặc đúng cách giúp nổi khi rơi xuống nước."
      ],
      "correctIndex": 2,
      "explanation": "Kéo chân có thể khiến người khác mất khả năng nổi.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-19-C",
      "topic": "water",
      "question": "Bạn đùa kéo chân dưới nước. Hành động nào KHÔNG an toàn?",
      "options": [
        "Kéo chân bạn lại",
        "Yêu cầu dừng và báo người giám sát",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể"
      ],
      "correctIndex": 0,
      "explanation": "Kéo chân có thể khiến người khác mất khả năng nổi.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-20-A",
      "topic": "water",
      "question": "Nhà có trẻ nhỏ và thùng nước. Em nên làm gì?",
      "options": [
        "Cho trẻ chơi cạnh thùng một mình",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Để thùng mở",
        "Nhờ người lớn đậy kín hoặc đổ nước khi không dùng"
      ],
      "correctIndex": 3,
      "explanation": "Trẻ nhỏ có thể đuối nước ngay trong vật chứa nước.",
      "difficulty": "easy"
    },
    {
      "id": "Q-water-20-B",
      "topic": "water",
      "question": "Nhà có trẻ nhỏ và thùng nước. Vì sao cách xử lý sau phù hợp: nhờ người lớn đậy kín hoặc đổ nước khi không dùng?",
      "options": [
        "Cứu từ vị trí an toàn tránh phát sinh thêm nạn nhân.",
        "Trẻ nhỏ có thể đuối nước ngay trong vật chứa nước.",
        "Đáy nông hoặc vật cản có thể gây chấn thương.",
        "Giếng hở có nguy cơ ngã và mắc kẹt."
      ],
      "correctIndex": 1,
      "explanation": "Trẻ nhỏ có thể đuối nước ngay trong vật chứa nước.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-20-C",
      "topic": "water",
      "question": "Nhà có trẻ nhỏ và thùng nước. Hành động nào KHÔNG an toàn?",
      "options": [
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Nhờ người lớn đậy kín hoặc đổ nước khi không dùng",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Để thùng mở"
      ],
      "correctIndex": 3,
      "explanation": "Trẻ nhỏ có thể đuối nước ngay trong vật chứa nước.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-21-A",
      "topic": "water",
      "question": "Mưa lũ gần nhà. Em nên làm gì?",
      "options": [
        "Ra xem nước lũ sát bờ",
        "Tuân thủ hướng dẫn sơ tán, tránh vùng ngập",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Bơi qua vùng ngập"
      ],
      "correctIndex": 1,
      "explanation": "Nước lũ có dòng chảy mạnh và vật cản khó thấy.",
      "difficulty": "easy"
    },
    {
      "id": "Q-water-21-B",
      "topic": "water",
      "question": "Mưa lũ gần nhà. Vì sao cách xử lý sau phù hợp: tuân thủ hướng dẫn sơ tán, tránh vùng ngập?",
      "options": [
        "Bờ trơn và nước sâu có thể gây ngã.",
        "Mặt đường trơn làm tăng nguy cơ ngã xuống nước.",
        "Biển cấm cảnh báo nguy cơ mất an toàn.",
        "Nước lũ có dòng chảy mạnh và vật cản khó thấy."
      ],
      "correctIndex": 3,
      "explanation": "Nước lũ có dòng chảy mạnh và vật cản khó thấy.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-21-C",
      "topic": "water",
      "question": "Mưa lũ gần nhà. Hành động nào KHÔNG an toàn?",
      "options": [
        "Tuân thủ hướng dẫn sơ tán, tránh vùng ngập",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Ra xem nước lũ sát bờ",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể"
      ],
      "correctIndex": 2,
      "explanation": "Nước lũ có dòng chảy mạnh và vật cản khó thấy.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-22-A",
      "topic": "water",
      "question": "Người vừa được đưa khỏi nước không thở bình thường. Em nên làm gì?",
      "options": [
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Dốc ngược người để đổ nước",
        "Chờ tự tỉnh",
        "Gọi 115, nhờ người biết sơ cứu hồi sức và làm theo điều phối viên"
      ],
      "correctIndex": 3,
      "explanation": "Hồi sức kịp thời quan trọng hơn việc cố đổ nước ra.",
      "difficulty": "easy"
    },
    {
      "id": "Q-water-22-B",
      "topic": "water",
      "question": "Người vừa được đưa khỏi nước không thở bình thường. Vì sao cách xử lý sau phù hợp: gọi 115, nhờ người biết sơ cứu hồi sức và làm theo điều phối viên?",
      "options": [
        "Sét có thể gây nguy hiểm ở vùng nước và nơi trống trải.",
        "Hồi sức kịp thời quan trọng hơn việc cố đổ nước ra.",
        "Vùng được quản lý giúp giảm nguy cơ gặp dòng chảy nguy hiểm.",
        "Người hướng dẫn giúp phát hiện nguy hiểm và hỗ trợ."
      ],
      "correctIndex": 1,
      "explanation": "Hồi sức kịp thời quan trọng hơn việc cố đổ nước ra.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-22-C",
      "topic": "water",
      "question": "Người vừa được đưa khỏi nước không thở bình thường. Hành động nào KHÔNG an toàn?",
      "options": [
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Dốc ngược người để đổ nước",
        "Gọi 115, nhờ người biết sơ cứu hồi sức và làm theo điều phối viên",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần"
      ],
      "correctIndex": 1,
      "explanation": "Hồi sức kịp thời quan trọng hơn việc cố đổ nước ra.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-23-A",
      "topic": "water",
      "question": "Bạn vừa suýt đuối nước và còn ho khó thở. Em nên làm gì?",
      "options": [
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Để bạn về một mình",
        "Cho bạn bơi tiếp",
        "Báo người lớn và gọi 115"
      ],
      "correctIndex": 3,
      "explanation": "Khó thở sau sự cố dưới nước cần đánh giá y tế khẩn cấp.",
      "difficulty": "easy"
    },
    {
      "id": "Q-water-23-B",
      "topic": "water",
      "question": "Bạn vừa suýt đuối nước và còn ho khó thở. Vì sao cách xử lý sau phù hợp: báo người lớn và gọi 115?",
      "options": [
        "Giữ nổi và gọi trợ giúp giúp giảm nguy cơ kiệt sức.",
        "Thi nín thở có thể gây mất ý thức dưới nước.",
        "Khó thở sau sự cố dưới nước cần đánh giá y tế khẩn cấp.",
        "Mệt mỏi làm giảm khả năng giữ nổi."
      ],
      "correctIndex": 2,
      "explanation": "Khó thở sau sự cố dưới nước cần đánh giá y tế khẩn cấp.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-23-C",
      "topic": "water",
      "question": "Bạn vừa suýt đuối nước và còn ho khó thở. Hành động nào KHÔNG an toàn?",
      "options": [
        "Báo người lớn và gọi 115",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Cho bạn bơi tiếp"
      ],
      "correctIndex": 3,
      "explanation": "Khó thở sau sự cố dưới nước cần đánh giá y tế khẩn cấp.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-24-A",
      "topic": "water",
      "question": "Đi dã ngoại gần hồ. Em nên làm gì?",
      "options": [
        "Thống nhất khu vực an toàn và người giám sát",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Tách nhóm tự đi xuống hồ",
        "Chơi sát mép nước"
      ],
      "correctIndex": 0,
      "explanation": "Kế hoạch giám sát giúp phát hiện và ngăn tai nạn.",
      "difficulty": "easy"
    },
    {
      "id": "Q-water-24-B",
      "topic": "water",
      "question": "Đi dã ngoại gần hồ. Vì sao cách xử lý sau phù hợp: thống nhất khu vực an toàn và người giám sát?",
      "options": [
        "Phao đồ chơi không thay thế áo phao cứu sinh.",
        "Tuân thủ nội quy giảm va chạm và tai nạn.",
        "Chống dòng trực diện dễ làm kiệt sức.",
        "Kế hoạch giám sát giúp phát hiện và ngăn tai nạn."
      ],
      "correctIndex": 3,
      "explanation": "Kế hoạch giám sát giúp phát hiện và ngăn tai nạn.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-24-C",
      "topic": "water",
      "question": "Đi dã ngoại gần hồ. Hành động nào KHÔNG an toàn?",
      "options": [
        "Tách nhóm tự đi xuống hồ",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Thống nhất khu vực an toàn và người giám sát"
      ],
      "correctIndex": 0,
      "explanation": "Kế hoạch giám sát giúp phát hiện và ngăn tai nạn.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-25-A",
      "topic": "water",
      "question": "Thấy nắp cống mất sau mưa. Em nên làm gì?",
      "options": [
        "Tránh xa và báo người có trách nhiệm",
        "Thử bước qua",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Thò chân kiểm tra"
      ],
      "correctIndex": 0,
      "explanation": "Cống hở có thể hút hoặc làm người ngã xuống.",
      "difficulty": "easy"
    },
    {
      "id": "Q-water-25-B",
      "topic": "water",
      "question": "Thấy nắp cống mất sau mưa. Vì sao cách xử lý sau phù hợp: tránh xa và báo người có trách nhiệm?",
      "options": [
        "Cống hở có thể hút hoặc làm người ngã xuống.",
        "Đáy nông hoặc vật cản có thể gây chấn thương.",
        "Nước chảy có thể cuốn người dù nhìn có vẻ nông.",
        "Kéo chân có thể khiến người khác mất khả năng nổi."
      ],
      "correctIndex": 0,
      "explanation": "Cống hở có thể hút hoặc làm người ngã xuống.",
      "difficulty": "medium"
    },
    {
      "id": "Q-water-25-C",
      "topic": "water",
      "question": "Thấy nắp cống mất sau mưa. Hành động nào KHÔNG an toàn?",
      "options": [
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Tránh xa và báo người có trách nhiệm",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Thử bước qua"
      ],
      "correctIndex": 3,
      "explanation": "Cống hở có thể hút hoặc làm người ngã xuống.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-01-A",
      "topic": "fire",
      "question": "Ngửi thấy mùi gas trong nhà. Em nên làm gì?",
      "options": [
        "Bật công tắc điện",
        "Rời nơi nguy hiểm, báo người lớn và gọi hỗ trợ từ ngoài",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Dùng bật lửa kiểm tra"
      ],
      "correctIndex": 1,
      "explanation": "Tia lửa có thể gây cháy nổ khi có khí gas.",
      "difficulty": "easy"
    },
    {
      "id": "Q-fire-01-B",
      "topic": "fire",
      "question": "Ngửi thấy mùi gas trong nhà. Vì sao cách xử lý sau phù hợp: rời nơi nguy hiểm, báo người lớn và gọi hỗ trợ từ ngoài?",
      "options": [
        "Tia lửa có thể gây cháy nổ khi có khí gas.",
        "Làm mát đúng cách giảm tổn thương do nhiệt.",
        "Nước gặp dầu nóng có thể làm lửa bùng mạnh.",
        "Lối thoát cần thông thoáng khi có sự cố."
      ],
      "correctIndex": 0,
      "explanation": "Tia lửa có thể gây cháy nổ khi có khí gas.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-01-C",
      "topic": "fire",
      "question": "Ngửi thấy mùi gas trong nhà. Hành động nào KHÔNG an toàn?",
      "options": [
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Rời nơi nguy hiểm, báo người lớn và gọi hỗ trợ từ ngoài",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Bật công tắc điện"
      ],
      "correctIndex": 3,
      "explanation": "Tia lửa có thể gây cháy nổ khi có khí gas.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-02-A",
      "topic": "fire",
      "question": "Phát hiện cháy ở trường. Em nên làm gì?",
      "options": [
        "Trốn trong nhà vệ sinh",
        "Quay lại lấy cặp",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Báo động, thoát theo hướng dẫn và gọi 114 từ nơi an toàn"
      ],
      "correctIndex": 3,
      "explanation": "Thoát sớm giúp tránh khói và lửa.",
      "difficulty": "easy"
    },
    {
      "id": "Q-fire-02-B",
      "topic": "fire",
      "question": "Phát hiện cháy ở trường. Vì sao cách xử lý sau phù hợp: báo động, thoát theo hướng dẫn và gọi 114 từ nơi an toàn?",
      "options": [
        "Nhiệt bất thường có thể báo hiệu sự cố pin.",
        "Thông tin chính xác giúp lực lượng cứu hộ tiếp cận.",
        "Bỏng nặng cần chăm sóc y tế khẩn cấp.",
        "Thoát sớm giúp tránh khói và lửa."
      ],
      "correctIndex": 3,
      "explanation": "Thoát sớm giúp tránh khói và lửa.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-02-C",
      "topic": "fire",
      "question": "Phát hiện cháy ở trường. Hành động nào KHÔNG an toàn?",
      "options": [
        "Trốn trong nhà vệ sinh",
        "Báo động, thoát theo hướng dẫn và gọi 114 từ nơi an toàn",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần"
      ],
      "correctIndex": 0,
      "explanation": "Thoát sớm giúp tránh khói và lửa.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-03-A",
      "topic": "fire",
      "question": "Cháy ở nhà cao tầng. Em nên làm gì?",
      "options": [
        "Dùng cầu thang thoát hiểm nếu an toàn",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Đi thang máy",
        "Chạy lên mái bất kể hướng dẫn"
      ],
      "correctIndex": 0,
      "explanation": "Thang máy có thể mất điện hoặc nhiễm khói.",
      "difficulty": "easy"
    },
    {
      "id": "Q-fire-03-B",
      "topic": "fire",
      "question": "Cháy ở nhà cao tầng. Vì sao cách xử lý sau phù hợp: dùng cầu thang thoát hiểm nếu an toàn?",
      "options": [
        "Quá tải có thể làm nóng dây và gây cháy.",
        "Dây hở có thể gây điện giật.",
        "Thang máy có thể mất điện hoặc nhiễm khói.",
        "Bình chữa cháy không thay thế việc thoát nạn an toàn."
      ],
      "correctIndex": 2,
      "explanation": "Thang máy có thể mất điện hoặc nhiễm khói.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-03-C",
      "topic": "fire",
      "question": "Cháy ở nhà cao tầng. Hành động nào KHÔNG an toàn?",
      "options": [
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Đi thang máy",
        "Dùng cầu thang thoát hiểm nếu an toàn"
      ],
      "correctIndex": 2,
      "explanation": "Thang máy có thể mất điện hoặc nhiễm khói.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-04-A",
      "topic": "fire",
      "question": "Khói trên hành lang thoát nạn. Em nên làm gì?",
      "options": [
        "Đứng thẳng chạy qua khói dày",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Di chuyển thấp theo lối còn an toàn, tránh vùng khói dày",
        "Núp chờ trong hành lang"
      ],
      "correctIndex": 2,
      "explanation": "Khói nóng và khí độc thường tích tụ phía trên.",
      "difficulty": "easy"
    },
    {
      "id": "Q-fire-04-B",
      "topic": "fire",
      "question": "Khói trên hành lang thoát nạn. Vì sao cách xử lý sau phù hợp: di chuyển thấp theo lối còn an toàn, tránh vùng khói dày?",
      "options": [
        "Pin hỏng có thể cháy hoặc phát nổ.",
        "Nguồn lửa nhỏ có thể gây cháy lớn.",
        "Chen lấn có thể làm ngã và cản trở thoát nạn.",
        "Khói nóng và khí độc thường tích tụ phía trên."
      ],
      "correctIndex": 3,
      "explanation": "Khói nóng và khí độc thường tích tụ phía trên.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-04-C",
      "topic": "fire",
      "question": "Khói trên hành lang thoát nạn. Hành động nào KHÔNG an toàn?",
      "options": [
        "Đứng thẳng chạy qua khói dày",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Di chuyển thấp theo lối còn an toàn, tránh vùng khói dày",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể"
      ],
      "correctIndex": 0,
      "explanation": "Khói nóng và khí độc thường tích tụ phía trên.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-05-A",
      "topic": "fire",
      "question": "Cửa thoát ra ngoài nóng bất thường. Em nên làm gì?",
      "options": [
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Không mở cửa, tìm lối khác hoặc báo vị trí cho cứu hộ",
        "Đập cửa rồi lao ra",
        "Mở cửa thật nhanh"
      ],
      "correctIndex": 1,
      "explanation": "Cửa nóng có thể báo hiệu lửa phía bên kia.",
      "difficulty": "easy"
    },
    {
      "id": "Q-fire-05-B",
      "topic": "fire",
      "question": "Cửa thoát ra ngoài nóng bất thường. Vì sao cách xử lý sau phù hợp: không mở cửa, tìm lối khác hoặc báo vị trí cho cứu hộ?",
      "options": [
        "Cửa nóng có thể báo hiệu lửa phía bên kia.",
        "Giấy dễ bắt lửa khi gần nguồn nhiệt.",
        "Diễn tập giúp ghi nhớ lối thoát và điểm tập kết.",
        "Báo động có thể xuất hiện trước khi nhìn thấy lửa."
      ],
      "correctIndex": 0,
      "explanation": "Cửa nóng có thể báo hiệu lửa phía bên kia.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-05-C",
      "topic": "fire",
      "question": "Cửa thoát ra ngoài nóng bất thường. Hành động nào KHÔNG an toàn?",
      "options": [
        "Không mở cửa, tìm lối khác hoặc báo vị trí cho cứu hộ",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Mở cửa thật nhanh"
      ],
      "correctIndex": 3,
      "explanation": "Cửa nóng có thể báo hiệu lửa phía bên kia.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-06-A",
      "topic": "fire",
      "question": "Bị kẹt trong phòng khi cháy. Em nên làm gì?",
      "options": [
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Đóng cửa ngăn khói, gọi 114 và ra hiệu từ cửa sổ an toàn",
        "Trốn dưới giường không báo ai",
        "Nhảy từ tầng cao"
      ],
      "correctIndex": 1,
      "explanation": "Cứu hộ cần biết vị trí người mắc kẹt.",
      "difficulty": "easy"
    },
    {
      "id": "Q-fire-06-B",
      "topic": "fire",
      "question": "Bị kẹt trong phòng khi cháy. Vì sao cách xử lý sau phù hợp: đóng cửa ngăn khói, gọi 114 và ra hiệu từ cửa sổ an toàn?",
      "options": [
        "Cứu hộ cần biết vị trí người mắc kẹt.",
        "Quay lại đám cháy có thể gây mắc kẹt.",
        "Làm mát đúng cách giảm tổn thương do nhiệt.",
        "Khoảng cách an toàn và đường thông thoáng giúp cứu hộ."
      ],
      "correctIndex": 0,
      "explanation": "Cứu hộ cần biết vị trí người mắc kẹt.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-06-C",
      "topic": "fire",
      "question": "Bị kẹt trong phòng khi cháy. Hành động nào KHÔNG an toàn?",
      "options": [
        "Nhảy từ tầng cao",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Đóng cửa ngăn khói, gọi 114 và ra hiệu từ cửa sổ an toàn"
      ],
      "correctIndex": 0,
      "explanation": "Cứu hộ cần biết vị trí người mắc kẹt.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-07-A",
      "topic": "fire",
      "question": "Quần áo bắt lửa. Em nên làm gì?",
      "options": [
        "Dừng lại, nằm xuống và lăn để dập lửa",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Chạy thật nhanh",
        "Trốn trong tủ"
      ],
      "correctIndex": 0,
      "explanation": "Chạy làm lửa bùng mạnh hơn.",
      "difficulty": "easy"
    },
    {
      "id": "Q-fire-07-B",
      "topic": "fire",
      "question": "Quần áo bắt lửa. Vì sao cách xử lý sau phù hợp: dừng lại, nằm xuống và lăn để dập lửa?",
      "options": [
        "Chạy làm lửa bùng mạnh hơn.",
        "Lối thoát cần thông thoáng khi có sự cố.",
        "Bỏng nặng cần chăm sóc y tế khẩn cấp.",
        "Tia lửa có thể gây cháy nổ khi có khí gas."
      ],
      "correctIndex": 0,
      "explanation": "Chạy làm lửa bùng mạnh hơn.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-07-C",
      "topic": "fire",
      "question": "Quần áo bắt lửa. Hành động nào KHÔNG an toàn?",
      "options": [
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Chạy thật nhanh",
        "Dừng lại, nằm xuống và lăn để dập lửa"
      ],
      "correctIndex": 2,
      "explanation": "Chạy làm lửa bùng mạnh hơn.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-08-A",
      "topic": "fire",
      "question": "Ổ cắm có tia lửa. Em nên làm gì?",
      "options": [
        "Tránh chạm, báo người lớn ngắt điện an toàn",
        "Đổ nước vào ổ cắm",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Dùng tay rút dây đang cháy"
      ],
      "correctIndex": 0,
      "explanation": "Điện có thể gây giật và cháy.",
      "difficulty": "easy"
    },
    {
      "id": "Q-fire-08-B",
      "topic": "fire",
      "question": "Ổ cắm có tia lửa. Vì sao cách xử lý sau phù hợp: tránh chạm, báo người lớn ngắt điện an toàn?",
      "options": [
        "Thông tin chính xác giúp lực lượng cứu hộ tiếp cận.",
        "Thoát sớm giúp tránh khói và lửa.",
        "Bình chữa cháy không thay thế việc thoát nạn an toàn.",
        "Điện có thể gây giật và cháy."
      ],
      "correctIndex": 3,
      "explanation": "Điện có thể gây giật và cháy.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-08-C",
      "topic": "fire",
      "question": "Ổ cắm có tia lửa. Hành động nào KHÔNG an toàn?",
      "options": [
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Tránh chạm, báo người lớn ngắt điện an toàn",
        "Đổ nước vào ổ cắm"
      ],
      "correctIndex": 3,
      "explanation": "Điện có thể gây giật và cháy.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-09-A",
      "topic": "fire",
      "question": "Dầu ăn trong chảo bốc cháy. Em nên làm gì?",
      "options": [
        "Đổ nước vào chảo",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Bê chảo đang cháy chạy ra ngoài",
        "Lùi xa, báo người lớn và thoát nếu không an toàn"
      ],
      "correctIndex": 3,
      "explanation": "Nước gặp dầu nóng có thể làm lửa bùng mạnh.",
      "difficulty": "easy"
    },
    {
      "id": "Q-fire-09-B",
      "topic": "fire",
      "question": "Dầu ăn trong chảo bốc cháy. Vì sao cách xử lý sau phù hợp: lùi xa, báo người lớn và thoát nếu không an toàn?",
      "options": [
        "Quá tải có thể làm nóng dây và gây cháy.",
        "Nước gặp dầu nóng có thể làm lửa bùng mạnh.",
        "Thang máy có thể mất điện hoặc nhiễm khói.",
        "Chen lấn có thể làm ngã và cản trở thoát nạn."
      ],
      "correctIndex": 1,
      "explanation": "Nước gặp dầu nóng có thể làm lửa bùng mạnh.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-09-C",
      "topic": "fire",
      "question": "Dầu ăn trong chảo bốc cháy. Hành động nào KHÔNG an toàn?",
      "options": [
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Đổ nước vào chảo",
        "Lùi xa, báo người lớn và thoát nếu không an toàn",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể"
      ],
      "correctIndex": 1,
      "explanation": "Nước gặp dầu nóng có thể làm lửa bùng mạnh.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-10-A",
      "topic": "fire",
      "question": "Điện thoại đang sạc nóng bất thường. Em nên làm gì?",
      "options": [
        "Ngừng sử dụng và báo người lớn xử lý an toàn",
        "Tiếp tục sạc qua đêm",
        "Đặt dưới gối",
        "Không tìm trợ giúp dù tình huống nguy hiểm"
      ],
      "correctIndex": 0,
      "explanation": "Nhiệt bất thường có thể báo hiệu sự cố pin.",
      "difficulty": "easy"
    },
    {
      "id": "Q-fire-10-B",
      "topic": "fire",
      "question": "Điện thoại đang sạc nóng bất thường. Vì sao cách xử lý sau phù hợp: ngừng sử dụng và báo người lớn xử lý an toàn?",
      "options": [
        "Pin hỏng có thể cháy hoặc phát nổ.",
        "Khói nóng và khí độc thường tích tụ phía trên.",
        "Nhiệt bất thường có thể báo hiệu sự cố pin.",
        "Giấy dễ bắt lửa khi gần nguồn nhiệt."
      ],
      "correctIndex": 2,
      "explanation": "Nhiệt bất thường có thể báo hiệu sự cố pin.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-10-C",
      "topic": "fire",
      "question": "Điện thoại đang sạc nóng bất thường. Hành động nào KHÔNG an toàn?",
      "options": [
        "Đặt dưới gối",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Ngừng sử dụng và báo người lớn xử lý an toàn"
      ],
      "correctIndex": 0,
      "explanation": "Nhiệt bất thường có thể báo hiệu sự cố pin.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-11-A",
      "topic": "fire",
      "question": "Dây điện bị bong vỏ. Em nên làm gì?",
      "options": [
        "Dùng tay thử điện",
        "Quấn giấy ướt quanh dây",
        "Không chạm và báo người lớn",
        "Không tìm trợ giúp dù tình huống nguy hiểm"
      ],
      "correctIndex": 2,
      "explanation": "Dây hở có thể gây điện giật.",
      "difficulty": "easy"
    },
    {
      "id": "Q-fire-11-B",
      "topic": "fire",
      "question": "Dây điện bị bong vỏ. Vì sao cách xử lý sau phù hợp: không chạm và báo người lớn?",
      "options": [
        "Dây hở có thể gây điện giật.",
        "Khoảng cách an toàn và đường thông thoáng giúp cứu hộ.",
        "Báo động có thể xuất hiện trước khi nhìn thấy lửa.",
        "Cửa nóng có thể báo hiệu lửa phía bên kia."
      ],
      "correctIndex": 0,
      "explanation": "Dây hở có thể gây điện giật.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-11-C",
      "topic": "fire",
      "question": "Dây điện bị bong vỏ. Hành động nào KHÔNG an toàn?",
      "options": [
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Dùng tay thử điện",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Không chạm và báo người lớn"
      ],
      "correctIndex": 1,
      "explanation": "Dây hở có thể gây điện giật.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-12-A",
      "topic": "fire",
      "question": "Thấy bạn nghịch diêm. Em nên làm gì?",
      "options": [
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Đốt gần rèm cửa",
        "Khuyên dừng và báo người lớn",
        "Tham gia đốt thử"
      ],
      "correctIndex": 2,
      "explanation": "Nguồn lửa nhỏ có thể gây cháy lớn.",
      "difficulty": "easy"
    },
    {
      "id": "Q-fire-12-B",
      "topic": "fire",
      "question": "Thấy bạn nghịch diêm. Vì sao cách xử lý sau phù hợp: khuyên dừng và báo người lớn?",
      "options": [
        "Tia lửa có thể gây cháy nổ khi có khí gas.",
        "Cứu hộ cần biết vị trí người mắc kẹt.",
        "Làm mát đúng cách giảm tổn thương do nhiệt.",
        "Nguồn lửa nhỏ có thể gây cháy lớn."
      ],
      "correctIndex": 3,
      "explanation": "Nguồn lửa nhỏ có thể gây cháy lớn.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-12-C",
      "topic": "fire",
      "question": "Thấy bạn nghịch diêm. Hành động nào KHÔNG an toàn?",
      "options": [
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Tham gia đốt thử",
        "Khuyên dừng và báo người lớn",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần"
      ],
      "correctIndex": 1,
      "explanation": "Nguồn lửa nhỏ có thể gây cháy lớn.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-13-A",
      "topic": "fire",
      "question": "Diễn tập thoát nạn ở trường. Em nên làm gì?",
      "options": [
        "Ở lại lớp chơi",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Thực hiện nghiêm túc theo hướng dẫn",
        "Chạy đua ra cửa"
      ],
      "correctIndex": 2,
      "explanation": "Diễn tập giúp ghi nhớ lối thoát và điểm tập kết.",
      "difficulty": "easy"
    },
    {
      "id": "Q-fire-13-B",
      "topic": "fire",
      "question": "Diễn tập thoát nạn ở trường. Vì sao cách xử lý sau phù hợp: thực hiện nghiêm túc theo hướng dẫn?",
      "options": [
        "Bỏng nặng cần chăm sóc y tế khẩn cấp.",
        "Thoát sớm giúp tránh khói và lửa.",
        "Diễn tập giúp ghi nhớ lối thoát và điểm tập kết.",
        "Chạy làm lửa bùng mạnh hơn."
      ],
      "correctIndex": 2,
      "explanation": "Diễn tập giúp ghi nhớ lối thoát và điểm tập kết.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-13-C",
      "topic": "fire",
      "question": "Diễn tập thoát nạn ở trường. Hành động nào KHÔNG an toàn?",
      "options": [
        "Chạy đua ra cửa",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Thực hiện nghiêm túc theo hướng dẫn",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể"
      ],
      "correctIndex": 0,
      "explanation": "Diễn tập giúp ghi nhớ lối thoát và điểm tập kết.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-14-A",
      "topic": "fire",
      "question": "Đã ra khỏi nhà đang cháy. Em nên làm gì?",
      "options": [
        "Vào lấy điện thoại",
        "Vào tìm đồ chơi",
        "Ở nơi an toàn, không quay lại",
        "Không tìm trợ giúp dù tình huống nguy hiểm"
      ],
      "correctIndex": 2,
      "explanation": "Quay lại đám cháy có thể gây mắc kẹt.",
      "difficulty": "easy"
    },
    {
      "id": "Q-fire-14-B",
      "topic": "fire",
      "question": "Đã ra khỏi nhà đang cháy. Vì sao cách xử lý sau phù hợp: ở nơi an toàn, không quay lại?",
      "options": [
        "Quay lại đám cháy có thể gây mắc kẹt.",
        "Bình chữa cháy không thay thế việc thoát nạn an toàn.",
        "Điện có thể gây giật và cháy.",
        "Thang máy có thể mất điện hoặc nhiễm khói."
      ],
      "correctIndex": 0,
      "explanation": "Quay lại đám cháy có thể gây mắc kẹt.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-14-C",
      "topic": "fire",
      "question": "Đã ra khỏi nhà đang cháy. Hành động nào KHÔNG an toàn?",
      "options": [
        "Ở nơi an toàn, không quay lại",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Vào lấy điện thoại",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần"
      ],
      "correctIndex": 2,
      "explanation": "Quay lại đám cháy có thể gây mắc kẹt.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-15-A",
      "topic": "fire",
      "question": "Thấy cửa thoát hiểm bị chặn. Em nên làm gì?",
      "options": [
        "Để nguyên",
        "Báo giáo viên hoặc người quản lý",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Chất thêm đồ trước cửa"
      ],
      "correctIndex": 1,
      "explanation": "Lối thoát cần thông thoáng khi có sự cố.",
      "difficulty": "easy"
    },
    {
      "id": "Q-fire-15-B",
      "topic": "fire",
      "question": "Thấy cửa thoát hiểm bị chặn. Vì sao cách xử lý sau phù hợp: báo giáo viên hoặc người quản lý?",
      "options": [
        "Lối thoát cần thông thoáng khi có sự cố.",
        "Khói nóng và khí độc thường tích tụ phía trên.",
        "Nước gặp dầu nóng có thể làm lửa bùng mạnh.",
        "Chen lấn có thể làm ngã và cản trở thoát nạn."
      ],
      "correctIndex": 0,
      "explanation": "Lối thoát cần thông thoáng khi có sự cố.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-15-C",
      "topic": "fire",
      "question": "Thấy cửa thoát hiểm bị chặn. Hành động nào KHÔNG an toàn?",
      "options": [
        "Để nguyên",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Báo giáo viên hoặc người quản lý",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần"
      ],
      "correctIndex": 0,
      "explanation": "Lối thoát cần thông thoáng khi có sự cố.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-16-A",
      "topic": "fire",
      "question": "Người lớn hỏi số cứu hỏa. Em nên làm gì?",
      "options": [
        "Gọi đùa để thử",
        "Gọi 114 khi có cháy và cung cấp địa chỉ",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Gọi số ngẫu nhiên"
      ],
      "correctIndex": 1,
      "explanation": "Thông tin chính xác giúp lực lượng cứu hộ tiếp cận.",
      "difficulty": "easy"
    },
    {
      "id": "Q-fire-16-B",
      "topic": "fire",
      "question": "Người lớn hỏi số cứu hỏa. Vì sao cách xử lý sau phù hợp: gọi 114 khi có cháy và cung cấp địa chỉ?",
      "options": [
        "Thông tin chính xác giúp lực lượng cứu hộ tiếp cận.",
        "Nhiệt bất thường có thể báo hiệu sự cố pin.",
        "Giấy dễ bắt lửa khi gần nguồn nhiệt.",
        "Cửa nóng có thể báo hiệu lửa phía bên kia."
      ],
      "correctIndex": 0,
      "explanation": "Thông tin chính xác giúp lực lượng cứu hộ tiếp cận.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-16-C",
      "topic": "fire",
      "question": "Người lớn hỏi số cứu hỏa. Hành động nào KHÔNG an toàn?",
      "options": [
        "Gọi 114 khi có cháy và cung cấp địa chỉ",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Gọi số ngẫu nhiên",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể"
      ],
      "correctIndex": 2,
      "explanation": "Thông tin chính xác giúp lực lượng cứu hộ tiếp cận.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-17-A",
      "topic": "fire",
      "question": "Có nhiều thiết bị công suất lớn chung ổ cắm. Em nên làm gì?",
      "options": [
        "Báo người lớn kiểm tra và tránh quá tải",
        "Che ổ cắm bằng vải",
        "Cắm thêm thiết bị",
        "Không tìm trợ giúp dù tình huống nguy hiểm"
      ],
      "correctIndex": 0,
      "explanation": "Quá tải có thể làm nóng dây và gây cháy.",
      "difficulty": "easy"
    },
    {
      "id": "Q-fire-17-B",
      "topic": "fire",
      "question": "Có nhiều thiết bị công suất lớn chung ổ cắm. Vì sao cách xử lý sau phù hợp: báo người lớn kiểm tra và tránh quá tải?",
      "options": [
        "Dây hở có thể gây điện giật.",
        "Cứu hộ cần biết vị trí người mắc kẹt.",
        "Khoảng cách an toàn và đường thông thoáng giúp cứu hộ.",
        "Quá tải có thể làm nóng dây và gây cháy."
      ],
      "correctIndex": 3,
      "explanation": "Quá tải có thể làm nóng dây và gây cháy.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-17-C",
      "topic": "fire",
      "question": "Có nhiều thiết bị công suất lớn chung ổ cắm. Hành động nào KHÔNG an toàn?",
      "options": [
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Cắm thêm thiết bị",
        "Báo người lớn kiểm tra và tránh quá tải",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể"
      ],
      "correctIndex": 1,
      "explanation": "Quá tải có thể làm nóng dây và gây cháy.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-18-A",
      "topic": "fire",
      "question": "Thấy pin bị phồng. Em nên làm gì?",
      "options": [
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Không chọc thủng, báo người lớn xử lý",
        "Ném vào lửa",
        "Ép pin cho xẹp"
      ],
      "correctIndex": 1,
      "explanation": "Pin hỏng có thể cháy hoặc phát nổ.",
      "difficulty": "easy"
    },
    {
      "id": "Q-fire-18-B",
      "topic": "fire",
      "question": "Thấy pin bị phồng. Vì sao cách xử lý sau phù hợp: không chọc thủng, báo người lớn xử lý?",
      "options": [
        "Pin hỏng có thể cháy hoặc phát nổ.",
        "Nguồn lửa nhỏ có thể gây cháy lớn.",
        "Tia lửa có thể gây cháy nổ khi có khí gas.",
        "Chạy làm lửa bùng mạnh hơn."
      ],
      "correctIndex": 0,
      "explanation": "Pin hỏng có thể cháy hoặc phát nổ.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-18-C",
      "topic": "fire",
      "question": "Thấy pin bị phồng. Hành động nào KHÔNG an toàn?",
      "options": [
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Ép pin cho xẹp",
        "Không chọc thủng, báo người lớn xử lý",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể"
      ],
      "correctIndex": 1,
      "explanation": "Pin hỏng có thể cháy hoặc phát nổ.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-19-A",
      "topic": "fire",
      "question": "Nghe chuông báo cháy. Em nên làm gì?",
      "options": [
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Chờ thấy lửa mới đi",
        "Bình tĩnh thoát theo hướng dẫn",
        "Tắt chuông rồi tiếp tục học"
      ],
      "correctIndex": 2,
      "explanation": "Báo động có thể xuất hiện trước khi nhìn thấy lửa.",
      "difficulty": "easy"
    },
    {
      "id": "Q-fire-19-B",
      "topic": "fire",
      "question": "Nghe chuông báo cháy. Vì sao cách xử lý sau phù hợp: bình tĩnh thoát theo hướng dẫn?",
      "options": [
        "Báo động có thể xuất hiện trước khi nhìn thấy lửa.",
        "Điện có thể gây giật và cháy.",
        "Diễn tập giúp ghi nhớ lối thoát và điểm tập kết.",
        "Thoát sớm giúp tránh khói và lửa."
      ],
      "correctIndex": 0,
      "explanation": "Báo động có thể xuất hiện trước khi nhìn thấy lửa.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-19-C",
      "topic": "fire",
      "question": "Nghe chuông báo cháy. Hành động nào KHÔNG an toàn?",
      "options": [
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Bình tĩnh thoát theo hướng dẫn",
        "Chờ thấy lửa mới đi",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần"
      ],
      "correctIndex": 2,
      "explanation": "Báo động có thể xuất hiện trước khi nhìn thấy lửa.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-20-A",
      "topic": "fire",
      "question": "Bạn bị bỏng nhẹ do nhiệt. Em nên làm gì?",
      "options": [
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Bôi kem đánh răng",
        "Báo người lớn, làm mát dưới nước sạch mát chảy nhẹ khoảng 20 phút",
        "Áp đá trực tiếp"
      ],
      "correctIndex": 2,
      "explanation": "Làm mát đúng cách giảm tổn thương do nhiệt.",
      "difficulty": "easy"
    },
    {
      "id": "Q-fire-20-B",
      "topic": "fire",
      "question": "Bạn bị bỏng nhẹ do nhiệt. Vì sao cách xử lý sau phù hợp: báo người lớn, làm mát dưới nước sạch mát chảy nhẹ khoảng 20 phút?",
      "options": [
        "Làm mát đúng cách giảm tổn thương do nhiệt.",
        "Nước gặp dầu nóng có thể làm lửa bùng mạnh.",
        "Thang máy có thể mất điện hoặc nhiễm khói.",
        "Quay lại đám cháy có thể gây mắc kẹt."
      ],
      "correctIndex": 0,
      "explanation": "Làm mát đúng cách giảm tổn thương do nhiệt.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-20-C",
      "topic": "fire",
      "question": "Bạn bị bỏng nhẹ do nhiệt. Hành động nào KHÔNG an toàn?",
      "options": [
        "Báo người lớn, làm mát dưới nước sạch mát chảy nhẹ khoảng 20 phút",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Bôi kem đánh răng",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần"
      ],
      "correctIndex": 2,
      "explanation": "Làm mát đúng cách giảm tổn thương do nhiệt.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-21-A",
      "topic": "fire",
      "question": "Bạn bị bỏng rộng hoặc sâu. Em nên làm gì?",
      "options": [
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Gọi 115 và nhờ người lớn hỗ trợ",
        "Bóc quần áo dính vào vết bỏng",
        "Chọc vỡ bóng nước"
      ],
      "correctIndex": 1,
      "explanation": "Bỏng nặng cần chăm sóc y tế khẩn cấp.",
      "difficulty": "easy"
    },
    {
      "id": "Q-fire-21-B",
      "topic": "fire",
      "question": "Bạn bị bỏng rộng hoặc sâu. Vì sao cách xử lý sau phù hợp: gọi 115 và nhờ người lớn hỗ trợ?",
      "options": [
        "Bỏng nặng cần chăm sóc y tế khẩn cấp.",
        "Nhiệt bất thường có thể báo hiệu sự cố pin.",
        "Lối thoát cần thông thoáng khi có sự cố.",
        "Khói nóng và khí độc thường tích tụ phía trên."
      ],
      "correctIndex": 0,
      "explanation": "Bỏng nặng cần chăm sóc y tế khẩn cấp.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-21-C",
      "topic": "fire",
      "question": "Bạn bị bỏng rộng hoặc sâu. Hành động nào KHÔNG an toàn?",
      "options": [
        "Gọi 115 và nhờ người lớn hỗ trợ",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Bóc quần áo dính vào vết bỏng",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần"
      ],
      "correctIndex": 2,
      "explanation": "Bỏng nặng cần chăm sóc y tế khẩn cấp.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-22-A",
      "topic": "fire",
      "question": "Thấy bình chữa cháy ở trường. Em nên làm gì?",
      "options": [
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Xịt thử vào bạn",
        "Tìm hiểu hướng dẫn với người lớn, ưu tiên thoát nạn khi cháy",
        "Tự lao vào đám cháy lớn"
      ],
      "correctIndex": 2,
      "explanation": "Bình chữa cháy không thay thế việc thoát nạn an toàn.",
      "difficulty": "easy"
    },
    {
      "id": "Q-fire-22-B",
      "topic": "fire",
      "question": "Thấy bình chữa cháy ở trường. Vì sao cách xử lý sau phù hợp: tìm hiểu hướng dẫn với người lớn, ưu tiên thoát nạn khi cháy?",
      "options": [
        "Thông tin chính xác giúp lực lượng cứu hộ tiếp cận.",
        "Bình chữa cháy không thay thế việc thoát nạn an toàn.",
        "Dây hở có thể gây điện giật.",
        "Cửa nóng có thể báo hiệu lửa phía bên kia."
      ],
      "correctIndex": 1,
      "explanation": "Bình chữa cháy không thay thế việc thoát nạn an toàn.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-22-C",
      "topic": "fire",
      "question": "Thấy bình chữa cháy ở trường. Hành động nào KHÔNG an toàn?",
      "options": [
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Tìm hiểu hướng dẫn với người lớn, ưu tiên thoát nạn khi cháy",
        "Xịt thử vào bạn",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần"
      ],
      "correctIndex": 2,
      "explanation": "Bình chữa cháy không thay thế việc thoát nạn an toàn.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-23-A",
      "topic": "fire",
      "question": "Đám đông chen ở cửa thoát hiểm. Em nên làm gì?",
      "options": [
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Đi theo hàng và hướng dẫn, không xô đẩy",
        "Đẩy người phía trước",
        "Quay ngược dòng người"
      ],
      "correctIndex": 1,
      "explanation": "Chen lấn có thể làm ngã và cản trở thoát nạn.",
      "difficulty": "easy"
    },
    {
      "id": "Q-fire-23-B",
      "topic": "fire",
      "question": "Đám đông chen ở cửa thoát hiểm. Vì sao cách xử lý sau phù hợp: đi theo hàng và hướng dẫn, không xô đẩy?",
      "options": [
        "Quá tải có thể làm nóng dây và gây cháy.",
        "Chen lấn có thể làm ngã và cản trở thoát nạn.",
        "Nguồn lửa nhỏ có thể gây cháy lớn.",
        "Cứu hộ cần biết vị trí người mắc kẹt."
      ],
      "correctIndex": 1,
      "explanation": "Chen lấn có thể làm ngã và cản trở thoát nạn.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-23-C",
      "topic": "fire",
      "question": "Đám đông chen ở cửa thoát hiểm. Hành động nào KHÔNG an toàn?",
      "options": [
        "Đẩy người phía trước",
        "Đi theo hàng và hướng dẫn, không xô đẩy",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể"
      ],
      "correctIndex": 0,
      "explanation": "Chen lấn có thể làm ngã và cản trở thoát nạn.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-24-A",
      "topic": "fire",
      "question": "Nến đang cháy gần giấy. Em nên làm gì?",
      "options": [
        "Báo người lớn dập nến hoặc di chuyển vật dễ cháy an toàn",
        "Đặt thêm giấy cạnh nến",
        "Để nến cháy khi đi ngủ",
        "Không tìm trợ giúp dù tình huống nguy hiểm"
      ],
      "correctIndex": 0,
      "explanation": "Giấy dễ bắt lửa khi gần nguồn nhiệt.",
      "difficulty": "easy"
    },
    {
      "id": "Q-fire-24-B",
      "topic": "fire",
      "question": "Nến đang cháy gần giấy. Vì sao cách xử lý sau phù hợp: báo người lớn dập nến hoặc di chuyển vật dễ cháy an toàn?",
      "options": [
        "Pin hỏng có thể cháy hoặc phát nổ.",
        "Giấy dễ bắt lửa khi gần nguồn nhiệt.",
        "Chạy làm lửa bùng mạnh hơn.",
        "Diễn tập giúp ghi nhớ lối thoát và điểm tập kết."
      ],
      "correctIndex": 1,
      "explanation": "Giấy dễ bắt lửa khi gần nguồn nhiệt.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-24-C",
      "topic": "fire",
      "question": "Nến đang cháy gần giấy. Hành động nào KHÔNG an toàn?",
      "options": [
        "Báo người lớn dập nến hoặc di chuyển vật dễ cháy an toàn",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Để nến cháy khi đi ngủ",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể"
      ],
      "correctIndex": 2,
      "explanation": "Giấy dễ bắt lửa khi gần nguồn nhiệt.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-25-A",
      "topic": "fire",
      "question": "Khói từ đám cháy ngoài đường. Em nên làm gì?",
      "options": [
        "Chặn đường xe cứu hỏa",
        "Đến gần quay video",
        "Tránh xa, không tụ tập và báo 114 nếu cần",
        "Không tìm trợ giúp dù tình huống nguy hiểm"
      ],
      "correctIndex": 2,
      "explanation": "Khoảng cách an toàn và đường thông thoáng giúp cứu hộ.",
      "difficulty": "easy"
    },
    {
      "id": "Q-fire-25-B",
      "topic": "fire",
      "question": "Khói từ đám cháy ngoài đường. Vì sao cách xử lý sau phù hợp: tránh xa, không tụ tập và báo 114 nếu cần?",
      "options": [
        "Khoảng cách an toàn và đường thông thoáng giúp cứu hộ.",
        "Điện có thể gây giật và cháy.",
        "Báo động có thể xuất hiện trước khi nhìn thấy lửa.",
        "Quay lại đám cháy có thể gây mắc kẹt."
      ],
      "correctIndex": 0,
      "explanation": "Khoảng cách an toàn và đường thông thoáng giúp cứu hộ.",
      "difficulty": "medium"
    },
    {
      "id": "Q-fire-25-C",
      "topic": "fire",
      "question": "Khói từ đám cháy ngoài đường. Hành động nào KHÔNG an toàn?",
      "options": [
        "Tránh xa, không tụ tập và báo 114 nếu cần",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Đến gần quay video",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần"
      ],
      "correctIndex": 2,
      "explanation": "Khoảng cách an toàn và đường thông thoáng giúp cứu hộ.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-01-A",
      "topic": "bullying",
      "question": "Bạn bị chế giễu ngoại hình. Em nên làm gì?",
      "options": [
        "Chế giễu lại",
        "Nói không đồng ý nếu an toàn và báo người lớn đáng tin",
        "Im lặng chịu đựng vì nghĩ mình đáng bị",
        "Không tìm trợ giúp dù tình huống nguy hiểm"
      ],
      "correctIndex": 1,
      "explanation": "Mọi học sinh đều có quyền được tôn trọng.",
      "difficulty": "easy"
    },
    {
      "id": "Q-bullying-01-B",
      "topic": "bullying",
      "question": "Bạn bị chế giễu ngoại hình. Vì sao cách xử lý sau phù hợp: nói không đồng ý nếu an toàn và báo người lớn đáng tin?",
      "options": [
        "Mọi học sinh đều có quyền được tôn trọng.",
        "Tổng đài 111 hỗ trợ bảo vệ trẻ em.",
        "Đáp trả bằng tin sai làm tăng tổn thương.",
        "Nơi có người hỗ trợ giúp giảm nguy cơ."
      ],
      "correctIndex": 0,
      "explanation": "Mọi học sinh đều có quyền được tôn trọng.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-01-C",
      "topic": "bullying",
      "question": "Bạn bị chế giễu ngoại hình. Hành động nào KHÔNG an toàn?",
      "options": [
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Chế giễu lại",
        "Nói không đồng ý nếu an toàn và báo người lớn đáng tin",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần"
      ],
      "correctIndex": 1,
      "explanation": "Mọi học sinh đều có quyền được tôn trọng.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-02-A",
      "topic": "bullying",
      "question": "Thấy bạn bị đánh. Em nên làm gì?",
      "options": [
        "Tìm người lớn hỗ trợ và gọi khẩn cấp nếu nguy hiểm",
        "Đứng quay video cổ vũ",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Lao vào đánh trả"
      ],
      "correctIndex": 0,
      "explanation": "Can thiệp an toàn tránh làm bạo lực leo thang.",
      "difficulty": "easy"
    },
    {
      "id": "Q-bullying-02-B",
      "topic": "bullying",
      "question": "Thấy bạn bị đánh. Vì sao cách xử lý sau phù hợp: tìm người lớn hỗ trợ và gọi khẩn cấp nếu nguy hiểm?",
      "options": [
        "Danh tính trực tuyến có thể không đúng sự thật.",
        "Hoàn cảnh gia đình không làm giảm quyền được tôn trọng.",
        "Bảo vệ tài khoản và bằng chứng giúp xử lý giả mạo.",
        "Can thiệp an toàn tránh làm bạo lực leo thang."
      ],
      "correctIndex": 3,
      "explanation": "Can thiệp an toàn tránh làm bạo lực leo thang.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-02-C",
      "topic": "bullying",
      "question": "Thấy bạn bị đánh. Hành động nào KHÔNG an toàn?",
      "options": [
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Tìm người lớn hỗ trợ và gọi khẩn cấp nếu nguy hiểm",
        "Đứng quay video cổ vũ"
      ],
      "correctIndex": 3,
      "explanation": "Can thiệp an toàn tránh làm bạo lực leo thang.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-03-A",
      "topic": "bullying",
      "question": "Nhận tin nhắn đe dọa. Em nên làm gì?",
      "options": [
        "Lưu bằng chứng nếu an toàn, chặn và báo người lớn",
        "Hẹn gặp riêng người gửi",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Đe dọa lại"
      ],
      "correctIndex": 0,
      "explanation": "Bằng chứng và hỗ trợ giúp xử lý nguy cơ.",
      "difficulty": "easy"
    },
    {
      "id": "Q-bullying-03-B",
      "topic": "bullying",
      "question": "Nhận tin nhắn đe dọa. Vì sao cách xử lý sau phù hợp: lưu bằng chứng nếu an toàn, chặn và báo người lớn?",
      "options": [
        "Bằng chứng và hỗ trợ giúp xử lý nguy cơ.",
        "Hỗ trợ từ người có trách nhiệm giúp giảm nguy hiểm.",
        "Lắng nghe không phán xét giúp bạn cảm thấy an toàn.",
        "Tôn trọng và bảo mật giúp bạn tiếp cận hỗ trợ."
      ],
      "correctIndex": 0,
      "explanation": "Bằng chứng và hỗ trợ giúp xử lý nguy cơ.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-03-C",
      "topic": "bullying",
      "question": "Nhận tin nhắn đe dọa. Hành động nào KHÔNG an toàn?",
      "options": [
        "Đe dọa lại",
        "Lưu bằng chứng nếu an toàn, chặn và báo người lớn",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần"
      ],
      "correctIndex": 0,
      "explanation": "Bằng chứng và hỗ trợ giúp xử lý nguy cơ.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-04-A",
      "topic": "bullying",
      "question": "Người lạ xin ảnh riêng tư. Em nên làm gì?",
      "options": [
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Giữ bí mật theo yêu cầu",
        "Từ chối, ngừng liên lạc và báo người lớn",
        "Gửi ảnh để được quà"
      ],
      "correctIndex": 2,
      "explanation": "Ảnh riêng tư có thể bị lợi dụng.",
      "difficulty": "easy"
    },
    {
      "id": "Q-bullying-04-B",
      "topic": "bullying",
      "question": "Người lạ xin ảnh riêng tư. Vì sao cách xử lý sau phù hợp: từ chối, ngừng liên lạc và báo người lớn?",
      "options": [
        "Quà tặng có thể được dùng để dụ dỗ.",
        "Phát tán có thể làm tăng nguy cơ xâm hại.",
        "Không cần chấp nhận nguy hiểm để được công nhận.",
        "Ảnh riêng tư có thể bị lợi dụng."
      ],
      "correctIndex": 3,
      "explanation": "Ảnh riêng tư có thể bị lợi dụng.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-04-C",
      "topic": "bullying",
      "question": "Người lạ xin ảnh riêng tư. Hành động nào KHÔNG an toàn?",
      "options": [
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Gửi ảnh để được quà",
        "Từ chối, ngừng liên lạc và báo người lớn"
      ],
      "correctIndex": 2,
      "explanation": "Ảnh riêng tư có thể bị lợi dụng.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-05-A",
      "topic": "bullying",
      "question": "Bạn bị cô lập khỏi nhóm. Em nên làm gì?",
      "options": [
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Lan truyền lời đồn",
        "Mời bạn tham gia và báo giáo viên nếu bị bắt nạt",
        "Cổ vũ việc cô lập"
      ],
      "correctIndex": 2,
      "explanation": "Sự hỗ trợ giúp giảm tổn thương và cô lập.",
      "difficulty": "easy"
    },
    {
      "id": "Q-bullying-05-B",
      "topic": "bullying",
      "question": "Bạn bị cô lập khỏi nhóm. Vì sao cách xử lý sau phù hợp: mời bạn tham gia và báo giáo viên nếu bị bắt nạt?",
      "options": [
        "Em có quyền đặt giới hạn với cơ thể mình.",
        "Sự hỗ trợ giúp giảm tổn thương và cô lập.",
        "Mật khẩu bảo vệ tài khoản và dữ liệu cá nhân.",
        "Quyền riêng tư cần được tôn trọng."
      ],
      "correctIndex": 1,
      "explanation": "Sự hỗ trợ giúp giảm tổn thương và cô lập.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-05-C",
      "topic": "bullying",
      "question": "Bạn bị cô lập khỏi nhóm. Hành động nào KHÔNG an toàn?",
      "options": [
        "Cổ vũ việc cô lập",
        "Mời bạn tham gia và báo giáo viên nếu bị bắt nạt",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể"
      ],
      "correctIndex": 0,
      "explanation": "Sự hỗ trợ giúp giảm tổn thương và cô lập.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-06-A",
      "topic": "bullying",
      "question": "Người quen chạm vào vùng riêng tư khiến em khó chịu. Em nên làm gì?",
      "options": [
        "Giữ bí mật vì người đó quen biết",
        "Rời đi nếu có thể và kể với người lớn đáng tin",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Tự trách mình"
      ],
      "correctIndex": 1,
      "explanation": "Em có quyền được bảo vệ kể cả trước người quen.",
      "difficulty": "easy"
    },
    {
      "id": "Q-bullying-06-B",
      "topic": "bullying",
      "question": "Người quen chạm vào vùng riêng tư khiến em khó chịu. Vì sao cách xử lý sau phù hợp: rời đi nếu có thể và kể với người lớn đáng tin?",
      "options": [
        "Em có quyền được bảo vệ kể cả trước người quen.",
        "Lời nói xúc phạm có thể gây tổn thương.",
        "Tổng đài 111 hỗ trợ bảo vệ trẻ em.",
        "Em vẫn có quyền được lắng nghe và bảo vệ."
      ],
      "correctIndex": 0,
      "explanation": "Em có quyền được bảo vệ kể cả trước người quen.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-06-C",
      "topic": "bullying",
      "question": "Người quen chạm vào vùng riêng tư khiến em khó chịu. Hành động nào KHÔNG an toàn?",
      "options": [
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Giữ bí mật vì người đó quen biết",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Rời đi nếu có thể và kể với người lớn đáng tin"
      ],
      "correctIndex": 1,
      "explanation": "Em có quyền được bảo vệ kể cả trước người quen.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-07-A",
      "topic": "bullying",
      "question": "Ai đó yêu cầu giữ bí mật về việc làm em sợ. Em nên làm gì?",
      "options": [
        "Gặp lại người đó một mình",
        "Giữ bí mật bằng mọi giá",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Kể với người lớn đáng tin"
      ],
      "correctIndex": 3,
      "explanation": "Bí mật gây sợ hãi không cần phải giữ.",
      "difficulty": "easy"
    },
    {
      "id": "Q-bullying-07-B",
      "topic": "bullying",
      "question": "Ai đó yêu cầu giữ bí mật về việc làm em sợ. Vì sao cách xử lý sau phù hợp: kể với người lớn đáng tin?",
      "options": [
        "Mọi học sinh đều có quyền được tôn trọng.",
        "Bí mật gây sợ hãi không cần phải giữ.",
        "Nơi có người hỗ trợ giúp giảm nguy cơ.",
        "Hoàn cảnh gia đình không làm giảm quyền được tôn trọng."
      ],
      "correctIndex": 1,
      "explanation": "Bí mật gây sợ hãi không cần phải giữ.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-07-C",
      "topic": "bullying",
      "question": "Ai đó yêu cầu giữ bí mật về việc làm em sợ. Hành động nào KHÔNG an toàn?",
      "options": [
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Giữ bí mật bằng mọi giá",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Kể với người lớn đáng tin"
      ],
      "correctIndex": 1,
      "explanation": "Bí mật gây sợ hãi không cần phải giữ.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-08-A",
      "topic": "bullying",
      "question": "Bạn bị ép đưa tiền. Em nên làm gì?",
      "options": [
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Tiếp tục đưa tiền mà không tìm hỗ trợ",
        "Tìm nơi an toàn và báo giáo viên hoặc gia đình",
        "Hẹn đánh nhau"
      ],
      "correctIndex": 2,
      "explanation": "Ép đưa tiền là hành vi cần được ngăn chặn.",
      "difficulty": "easy"
    },
    {
      "id": "Q-bullying-08-B",
      "topic": "bullying",
      "question": "Bạn bị ép đưa tiền. Vì sao cách xử lý sau phù hợp: tìm nơi an toàn và báo giáo viên hoặc gia đình?",
      "options": [
        "Ép đưa tiền là hành vi cần được ngăn chặn.",
        "Can thiệp an toàn tránh làm bạo lực leo thang.",
        "Hỗ trợ từ người có trách nhiệm giúp giảm nguy hiểm.",
        "Bảo vệ tài khoản và bằng chứng giúp xử lý giả mạo."
      ],
      "correctIndex": 0,
      "explanation": "Ép đưa tiền là hành vi cần được ngăn chặn.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-08-C",
      "topic": "bullying",
      "question": "Bạn bị ép đưa tiền. Hành động nào KHÔNG an toàn?",
      "options": [
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Hẹn đánh nhau",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Tìm nơi an toàn và báo giáo viên hoặc gia đình"
      ],
      "correctIndex": 1,
      "explanation": "Ép đưa tiền là hành vi cần được ngăn chặn.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-09-A",
      "topic": "bullying",
      "question": "Bị tung tin sai trên mạng. Em nên làm gì?",
      "options": [
        "Chia sẻ tin sai khác",
        "Lưu bằng chứng, báo cáo bài viết và nhờ hỗ trợ",
        "Đăng thông tin riêng của đối phương",
        "Không tìm trợ giúp dù tình huống nguy hiểm"
      ],
      "correctIndex": 1,
      "explanation": "Đáp trả bằng tin sai làm tăng tổn thương.",
      "difficulty": "easy"
    },
    {
      "id": "Q-bullying-09-B",
      "topic": "bullying",
      "question": "Bị tung tin sai trên mạng. Vì sao cách xử lý sau phù hợp: lưu bằng chứng, báo cáo bài viết và nhờ hỗ trợ?",
      "options": [
        "Đáp trả bằng tin sai làm tăng tổn thương.",
        "Lắng nghe không phán xét giúp bạn cảm thấy an toàn.",
        "Bằng chứng và hỗ trợ giúp xử lý nguy cơ.",
        "Quà tặng có thể được dùng để dụ dỗ."
      ],
      "correctIndex": 0,
      "explanation": "Đáp trả bằng tin sai làm tăng tổn thương.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-09-C",
      "topic": "bullying",
      "question": "Bị tung tin sai trên mạng. Hành động nào KHÔNG an toàn?",
      "options": [
        "Lưu bằng chứng, báo cáo bài viết và nhờ hỗ trợ",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Đăng thông tin riêng của đối phương",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể"
      ],
      "correctIndex": 2,
      "explanation": "Đáp trả bằng tin sai làm tăng tổn thương.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-10-A",
      "topic": "bullying",
      "question": "Người lạ hẹn gặp qua mạng. Em nên làm gì?",
      "options": [
        "Đi gặp mà không báo ai",
        "Không gặp riêng và báo người lớn",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Gửi địa chỉ nhà"
      ],
      "correctIndex": 1,
      "explanation": "Danh tính trực tuyến có thể không đúng sự thật.",
      "difficulty": "easy"
    },
    {
      "id": "Q-bullying-10-B",
      "topic": "bullying",
      "question": "Người lạ hẹn gặp qua mạng. Vì sao cách xử lý sau phù hợp: không gặp riêng và báo người lớn?",
      "options": [
        "Phát tán có thể làm tăng nguy cơ xâm hại.",
        "Em có quyền đặt giới hạn với cơ thể mình.",
        "Ảnh riêng tư có thể bị lợi dụng.",
        "Danh tính trực tuyến có thể không đúng sự thật."
      ],
      "correctIndex": 3,
      "explanation": "Danh tính trực tuyến có thể không đúng sự thật.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-10-C",
      "topic": "bullying",
      "question": "Người lạ hẹn gặp qua mạng. Hành động nào KHÔNG an toàn?",
      "options": [
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Không gặp riêng và báo người lớn",
        "Đi gặp mà không báo ai",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể"
      ],
      "correctIndex": 2,
      "explanation": "Danh tính trực tuyến có thể không đúng sự thật.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-11-A",
      "topic": "bullying",
      "question": "Bạn kể bị xâm hại. Em nên làm gì?",
      "options": [
        "Lắng nghe, tin tưởng và giúp bạn tìm người lớn hỗ trợ",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Trách bạn",
        "Kể công khai cho cả lớp"
      ],
      "correctIndex": 0,
      "explanation": "Tôn trọng và bảo mật giúp bạn tiếp cận hỗ trợ.",
      "difficulty": "easy"
    },
    {
      "id": "Q-bullying-11-B",
      "topic": "bullying",
      "question": "Bạn kể bị xâm hại. Vì sao cách xử lý sau phù hợp: lắng nghe, tin tưởng và giúp bạn tìm người lớn hỗ trợ?",
      "options": [
        "Em vẫn có quyền được lắng nghe và bảo vệ.",
        "Mật khẩu bảo vệ tài khoản và dữ liệu cá nhân.",
        "Tôn trọng và bảo mật giúp bạn tiếp cận hỗ trợ.",
        "Sự hỗ trợ giúp giảm tổn thương và cô lập."
      ],
      "correctIndex": 2,
      "explanation": "Tôn trọng và bảo mật giúp bạn tiếp cận hỗ trợ.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-11-C",
      "topic": "bullying",
      "question": "Bạn kể bị xâm hại. Hành động nào KHÔNG an toàn?",
      "options": [
        "Trách bạn",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Lắng nghe, tin tưởng và giúp bạn tìm người lớn hỗ trợ",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể"
      ],
      "correctIndex": 0,
      "explanation": "Tôn trọng và bảo mật giúp bạn tiếp cận hỗ trợ.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-12-A",
      "topic": "bullying",
      "question": "Bạn bị ép tham gia trò nguy hiểm. Em nên làm gì?",
      "options": [
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Từ chối, rời đi và tìm hỗ trợ",
        "Ép người khác làm thay",
        "Làm theo để được kết bạn"
      ],
      "correctIndex": 1,
      "explanation": "Không cần chấp nhận nguy hiểm để được công nhận.",
      "difficulty": "easy"
    },
    {
      "id": "Q-bullying-12-B",
      "topic": "bullying",
      "question": "Bạn bị ép tham gia trò nguy hiểm. Vì sao cách xử lý sau phù hợp: từ chối, rời đi và tìm hỗ trợ?",
      "options": [
        "Không cần chấp nhận nguy hiểm để được công nhận.",
        "Em có quyền được bảo vệ kể cả trước người quen.",
        "Tổng đài 111 hỗ trợ bảo vệ trẻ em.",
        "Mọi học sinh đều có quyền được tôn trọng."
      ],
      "correctIndex": 0,
      "explanation": "Không cần chấp nhận nguy hiểm để được công nhận.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-12-C",
      "topic": "bullying",
      "question": "Bạn bị ép tham gia trò nguy hiểm. Hành động nào KHÔNG an toàn?",
      "options": [
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Từ chối, rời đi và tìm hỗ trợ",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Làm theo để được kết bạn"
      ],
      "correctIndex": 3,
      "explanation": "Không cần chấp nhận nguy hiểm để được công nhận.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-13-A",
      "topic": "bullying",
      "question": "Ai đó đăng ảnh em không đồng ý. Em nên làm gì?",
      "options": [
        "Yêu cầu gỡ nếu an toàn và báo cáo với người lớn",
        "Chấp nhận vì không có quyền phản đối",
        "Đăng ảnh riêng tư của họ",
        "Không tìm trợ giúp dù tình huống nguy hiểm"
      ],
      "correctIndex": 0,
      "explanation": "Quyền riêng tư cần được tôn trọng.",
      "difficulty": "easy"
    },
    {
      "id": "Q-bullying-13-B",
      "topic": "bullying",
      "question": "Ai đó đăng ảnh em không đồng ý. Vì sao cách xử lý sau phù hợp: yêu cầu gỡ nếu an toàn và báo cáo với người lớn?",
      "options": [
        "Bí mật gây sợ hãi không cần phải giữ.",
        "Can thiệp an toàn tránh làm bạo lực leo thang.",
        "Hoàn cảnh gia đình không làm giảm quyền được tôn trọng.",
        "Quyền riêng tư cần được tôn trọng."
      ],
      "correctIndex": 3,
      "explanation": "Quyền riêng tư cần được tôn trọng.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-13-C",
      "topic": "bullying",
      "question": "Ai đó đăng ảnh em không đồng ý. Hành động nào KHÔNG an toàn?",
      "options": [
        "Yêu cầu gỡ nếu an toàn và báo cáo với người lớn",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Đăng ảnh riêng tư của họ"
      ],
      "correctIndex": 3,
      "explanation": "Quyền riêng tư cần được tôn trọng.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-14-A",
      "topic": "bullying",
      "question": "Bạn dùng biệt danh xúc phạm. Em nên làm gì?",
      "options": [
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Khuyến khích cả lớp gọi theo",
        "Đặt biệt danh xúc phạm lại",
        "Yêu cầu dừng và tìm hỗ trợ nếu tiếp diễn"
      ],
      "correctIndex": 3,
      "explanation": "Lời nói xúc phạm có thể gây tổn thương.",
      "difficulty": "easy"
    },
    {
      "id": "Q-bullying-14-B",
      "topic": "bullying",
      "question": "Bạn dùng biệt danh xúc phạm. Vì sao cách xử lý sau phù hợp: yêu cầu dừng và tìm hỗ trợ nếu tiếp diễn?",
      "options": [
        "Hỗ trợ từ người có trách nhiệm giúp giảm nguy hiểm.",
        "Lời nói xúc phạm có thể gây tổn thương.",
        "Bằng chứng và hỗ trợ giúp xử lý nguy cơ.",
        "Ép đưa tiền là hành vi cần được ngăn chặn."
      ],
      "correctIndex": 1,
      "explanation": "Lời nói xúc phạm có thể gây tổn thương.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-14-C",
      "topic": "bullying",
      "question": "Bạn dùng biệt danh xúc phạm. Hành động nào KHÔNG an toàn?",
      "options": [
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Đặt biệt danh xúc phạm lại",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Yêu cầu dừng và tìm hỗ trợ nếu tiếp diễn"
      ],
      "correctIndex": 1,
      "explanation": "Lời nói xúc phạm có thể gây tổn thương.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-15-A",
      "topic": "bullying",
      "question": "Bị chặn đường sau giờ học. Em nên làm gì?",
      "options": [
        "Thách thức nhóm đang chặn đường",
        "Đi vào chỗ vắng",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Đi về nơi đông người, báo người lớn hoặc gọi 113 khi nguy hiểm"
      ],
      "correctIndex": 3,
      "explanation": "Nơi có người hỗ trợ giúp giảm nguy cơ.",
      "difficulty": "easy"
    },
    {
      "id": "Q-bullying-15-B",
      "topic": "bullying",
      "question": "Bị chặn đường sau giờ học. Vì sao cách xử lý sau phù hợp: đi về nơi đông người, báo người lớn hoặc gọi 113 khi nguy hiểm?",
      "options": [
        "Quà tặng có thể được dùng để dụ dỗ.",
        "Ảnh riêng tư có thể bị lợi dụng.",
        "Đáp trả bằng tin sai làm tăng tổn thương.",
        "Nơi có người hỗ trợ giúp giảm nguy cơ."
      ],
      "correctIndex": 3,
      "explanation": "Nơi có người hỗ trợ giúp giảm nguy cơ.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-15-C",
      "topic": "bullying",
      "question": "Bị chặn đường sau giờ học. Hành động nào KHÔNG an toàn?",
      "options": [
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Đi về nơi đông người, báo người lớn hoặc gọi 113 khi nguy hiểm",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Đi vào chỗ vắng"
      ],
      "correctIndex": 3,
      "explanation": "Nơi có người hỗ trợ giúp giảm nguy cơ.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-16-A",
      "topic": "bullying",
      "question": "Một nhóm lập tài khoản giả mạo bạn. Em nên làm gì?",
      "options": [
        "Báo cáo tài khoản và lưu bằng chứng",
        "Chia sẻ mật khẩu để nhờ bạn xử lý",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Tạo tài khoản giả trả đũa"
      ],
      "correctIndex": 0,
      "explanation": "Bảo vệ tài khoản và bằng chứng giúp xử lý giả mạo.",
      "difficulty": "easy"
    },
    {
      "id": "Q-bullying-16-B",
      "topic": "bullying",
      "question": "Một nhóm lập tài khoản giả mạo bạn. Vì sao cách xử lý sau phù hợp: báo cáo tài khoản và lưu bằng chứng?",
      "options": [
        "Sự hỗ trợ giúp giảm tổn thương và cô lập.",
        "Bảo vệ tài khoản và bằng chứng giúp xử lý giả mạo.",
        "Danh tính trực tuyến có thể không đúng sự thật.",
        "Em có quyền đặt giới hạn với cơ thể mình."
      ],
      "correctIndex": 1,
      "explanation": "Bảo vệ tài khoản và bằng chứng giúp xử lý giả mạo.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-16-C",
      "topic": "bullying",
      "question": "Một nhóm lập tài khoản giả mạo bạn. Hành động nào KHÔNG an toàn?",
      "options": [
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Tạo tài khoản giả trả đũa",
        "Báo cáo tài khoản và lưu bằng chứng",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần"
      ],
      "correctIndex": 1,
      "explanation": "Bảo vệ tài khoản và bằng chứng giúp xử lý giả mạo.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-17-A",
      "topic": "bullying",
      "question": "Bạn có dấu hiệu buồn sợ vì bị bắt nạt. Em nên làm gì?",
      "options": [
        "Chê bạn yếu đuối",
        "Ép bạn kể trước lớp",
        "Hỏi thăm riêng và khuyến khích tìm người hỗ trợ",
        "Không tìm trợ giúp dù tình huống nguy hiểm"
      ],
      "correctIndex": 2,
      "explanation": "Lắng nghe không phán xét giúp bạn cảm thấy an toàn.",
      "difficulty": "easy"
    },
    {
      "id": "Q-bullying-17-B",
      "topic": "bullying",
      "question": "Bạn có dấu hiệu buồn sợ vì bị bắt nạt. Vì sao cách xử lý sau phù hợp: hỏi thăm riêng và khuyến khích tìm người hỗ trợ?",
      "options": [
        "Lắng nghe không phán xét giúp bạn cảm thấy an toàn.",
        "Em vẫn có quyền được lắng nghe và bảo vệ.",
        "Em có quyền được bảo vệ kể cả trước người quen.",
        "Tôn trọng và bảo mật giúp bạn tiếp cận hỗ trợ."
      ],
      "correctIndex": 0,
      "explanation": "Lắng nghe không phán xét giúp bạn cảm thấy an toàn.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-17-C",
      "topic": "bullying",
      "question": "Bạn có dấu hiệu buồn sợ vì bị bắt nạt. Hành động nào KHÔNG an toàn?",
      "options": [
        "Hỏi thăm riêng và khuyến khích tìm người hỗ trợ",
        "Chê bạn yếu đuối",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể"
      ],
      "correctIndex": 1,
      "explanation": "Lắng nghe không phán xét giúp bạn cảm thấy an toàn.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-18-A",
      "topic": "bullying",
      "question": "Có người gửi nội dung tình dục không mong muốn. Em nên làm gì?",
      "options": [
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Chuyển tiếp cho nhóm bạn",
        "Tiếp tục trò chuyện riêng",
        "Không phát tán, chặn và báo người lớn"
      ],
      "correctIndex": 3,
      "explanation": "Phát tán có thể làm tăng nguy cơ xâm hại.",
      "difficulty": "easy"
    },
    {
      "id": "Q-bullying-18-B",
      "topic": "bullying",
      "question": "Có người gửi nội dung tình dục không mong muốn. Vì sao cách xử lý sau phù hợp: không phát tán, chặn và báo người lớn?",
      "options": [
        "Bí mật gây sợ hãi không cần phải giữ.",
        "Phát tán có thể làm tăng nguy cơ xâm hại.",
        "Không cần chấp nhận nguy hiểm để được công nhận.",
        "Mọi học sinh đều có quyền được tôn trọng."
      ],
      "correctIndex": 1,
      "explanation": "Phát tán có thể làm tăng nguy cơ xâm hại.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-18-C",
      "topic": "bullying",
      "question": "Có người gửi nội dung tình dục không mong muốn. Hành động nào KHÔNG an toàn?",
      "options": [
        "Chuyển tiếp cho nhóm bạn",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Không phát tán, chặn và báo người lớn",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần"
      ],
      "correctIndex": 0,
      "explanation": "Phát tán có thể làm tăng nguy cơ xâm hại.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-19-A",
      "topic": "bullying",
      "question": "Người khác đòi mật khẩu để chứng minh tình bạn. Em nên làm gì?",
      "options": [
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Gửi mật khẩu",
        "Đăng mật khẩu lên nhóm",
        "Từ chối và giữ mật khẩu riêng"
      ],
      "correctIndex": 3,
      "explanation": "Mật khẩu bảo vệ tài khoản và dữ liệu cá nhân.",
      "difficulty": "easy"
    },
    {
      "id": "Q-bullying-19-B",
      "topic": "bullying",
      "question": "Người khác đòi mật khẩu để chứng minh tình bạn. Vì sao cách xử lý sau phù hợp: từ chối và giữ mật khẩu riêng?",
      "options": [
        "Quyền riêng tư cần được tôn trọng.",
        "Mật khẩu bảo vệ tài khoản và dữ liệu cá nhân.",
        "Ép đưa tiền là hành vi cần được ngăn chặn.",
        "Can thiệp an toàn tránh làm bạo lực leo thang."
      ],
      "correctIndex": 1,
      "explanation": "Mật khẩu bảo vệ tài khoản và dữ liệu cá nhân.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-19-C",
      "topic": "bullying",
      "question": "Người khác đòi mật khẩu để chứng minh tình bạn. Hành động nào KHÔNG an toàn?",
      "options": [
        "Gửi mật khẩu",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Từ chối và giữ mật khẩu riêng"
      ],
      "correctIndex": 0,
      "explanation": "Mật khẩu bảo vệ tài khoản và dữ liệu cá nhân.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-20-A",
      "topic": "bullying",
      "question": "Em cần hỗ trợ bảo vệ trẻ em. Em nên làm gì?",
      "options": [
        "Gọi số lạ không rõ nguồn",
        "Tự giải quyết mọi việc một mình",
        "Liên hệ người lớn đáng tin hoặc tổng đài 111",
        "Không tìm trợ giúp dù tình huống nguy hiểm"
      ],
      "correctIndex": 2,
      "explanation": "Tổng đài 111 hỗ trợ bảo vệ trẻ em.",
      "difficulty": "easy"
    },
    {
      "id": "Q-bullying-20-B",
      "topic": "bullying",
      "question": "Em cần hỗ trợ bảo vệ trẻ em. Vì sao cách xử lý sau phù hợp: liên hệ người lớn đáng tin hoặc tổng đài 111?",
      "options": [
        "Đáp trả bằng tin sai làm tăng tổn thương.",
        "Lời nói xúc phạm có thể gây tổn thương.",
        "Tổng đài 111 hỗ trợ bảo vệ trẻ em.",
        "Bằng chứng và hỗ trợ giúp xử lý nguy cơ."
      ],
      "correctIndex": 2,
      "explanation": "Tổng đài 111 hỗ trợ bảo vệ trẻ em.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-20-C",
      "topic": "bullying",
      "question": "Em cần hỗ trợ bảo vệ trẻ em. Hành động nào KHÔNG an toàn?",
      "options": [
        "Gọi số lạ không rõ nguồn",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Liên hệ người lớn đáng tin hoặc tổng đài 111"
      ],
      "correctIndex": 0,
      "explanation": "Tổng đài 111 hỗ trợ bảo vệ trẻ em.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-21-A",
      "topic": "bullying",
      "question": "Bạn bị phân biệt vì hoàn cảnh gia đình. Em nên làm gì?",
      "options": [
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Tách bạn khỏi nhóm",
        "Đối xử tôn trọng và báo giáo viên khi cần",
        "Hùa theo lời chê"
      ],
      "correctIndex": 2,
      "explanation": "Hoàn cảnh gia đình không làm giảm quyền được tôn trọng.",
      "difficulty": "easy"
    },
    {
      "id": "Q-bullying-21-B",
      "topic": "bullying",
      "question": "Bạn bị phân biệt vì hoàn cảnh gia đình. Vì sao cách xử lý sau phù hợp: đối xử tôn trọng và báo giáo viên khi cần?",
      "options": [
        "Danh tính trực tuyến có thể không đúng sự thật.",
        "Nơi có người hỗ trợ giúp giảm nguy cơ.",
        "Ảnh riêng tư có thể bị lợi dụng.",
        "Hoàn cảnh gia đình không làm giảm quyền được tôn trọng."
      ],
      "correctIndex": 3,
      "explanation": "Hoàn cảnh gia đình không làm giảm quyền được tôn trọng.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-21-C",
      "topic": "bullying",
      "question": "Bạn bị phân biệt vì hoàn cảnh gia đình. Hành động nào KHÔNG an toàn?",
      "options": [
        "Hùa theo lời chê",
        "Đối xử tôn trọng và báo giáo viên khi cần",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần"
      ],
      "correctIndex": 0,
      "explanation": "Hoàn cảnh gia đình không làm giảm quyền được tôn trọng.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-22-A",
      "topic": "bullying",
      "question": "Thấy cuộc cãi vã sắp thành đánh nhau. Em nên làm gì?",
      "options": [
        "Đứng giữa khi có nguy cơ bị thương",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Kích động đánh nhau",
        "Giữ khoảng cách và gọi người lớn"
      ],
      "correctIndex": 3,
      "explanation": "Hỗ trợ từ người có trách nhiệm giúp giảm nguy hiểm.",
      "difficulty": "easy"
    },
    {
      "id": "Q-bullying-22-B",
      "topic": "bullying",
      "question": "Thấy cuộc cãi vã sắp thành đánh nhau. Vì sao cách xử lý sau phù hợp: giữ khoảng cách và gọi người lớn?",
      "options": [
        "Bảo vệ tài khoản và bằng chứng giúp xử lý giả mạo.",
        "Hỗ trợ từ người có trách nhiệm giúp giảm nguy hiểm.",
        "Tôn trọng và bảo mật giúp bạn tiếp cận hỗ trợ.",
        "Sự hỗ trợ giúp giảm tổn thương và cô lập."
      ],
      "correctIndex": 1,
      "explanation": "Hỗ trợ từ người có trách nhiệm giúp giảm nguy hiểm.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-22-C",
      "topic": "bullying",
      "question": "Thấy cuộc cãi vã sắp thành đánh nhau. Hành động nào KHÔNG an toàn?",
      "options": [
        "Giữ khoảng cách và gọi người lớn",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Kích động đánh nhau",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần"
      ],
      "correctIndex": 2,
      "explanation": "Hỗ trợ từ người có trách nhiệm giúp giảm nguy hiểm.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-23-A",
      "topic": "bullying",
      "question": "Người lạ cho quà để dụ đi theo. Em nên làm gì?",
      "options": [
        "Giữ kín cuộc gặp",
        "Từ chối, đi về nơi an toàn và báo người lớn",
        "Đi theo nhận quà",
        "Không tìm trợ giúp dù tình huống nguy hiểm"
      ],
      "correctIndex": 1,
      "explanation": "Quà tặng có thể được dùng để dụ dỗ.",
      "difficulty": "easy"
    },
    {
      "id": "Q-bullying-23-B",
      "topic": "bullying",
      "question": "Người lạ cho quà để dụ đi theo. Vì sao cách xử lý sau phù hợp: từ chối, đi về nơi an toàn và báo người lớn?",
      "options": [
        "Lắng nghe không phán xét giúp bạn cảm thấy an toàn.",
        "Quà tặng có thể được dùng để dụ dỗ.",
        "Không cần chấp nhận nguy hiểm để được công nhận.",
        "Em có quyền được bảo vệ kể cả trước người quen."
      ],
      "correctIndex": 1,
      "explanation": "Quà tặng có thể được dùng để dụ dỗ.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-23-C",
      "topic": "bullying",
      "question": "Người lạ cho quà để dụ đi theo. Hành động nào KHÔNG an toàn?",
      "options": [
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Từ chối, đi về nơi an toàn và báo người lớn",
        "Đi theo nhận quà",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể"
      ],
      "correctIndex": 2,
      "explanation": "Quà tặng có thể được dùng để dụ dỗ.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-24-A",
      "topic": "bullying",
      "question": "Người khác ép em ôm dù em không muốn. Em nên làm gì?",
      "options": [
        "Chấp nhận vì phải lịch sự",
        "Tự trách vì khó chịu",
        "Nói không nếu an toàn và tìm người hỗ trợ",
        "Không tìm trợ giúp dù tình huống nguy hiểm"
      ],
      "correctIndex": 2,
      "explanation": "Em có quyền đặt giới hạn với cơ thể mình.",
      "difficulty": "easy"
    },
    {
      "id": "Q-bullying-24-B",
      "topic": "bullying",
      "question": "Người khác ép em ôm dù em không muốn. Vì sao cách xử lý sau phù hợp: nói không nếu an toàn và tìm người hỗ trợ?",
      "options": [
        "Quyền riêng tư cần được tôn trọng.",
        "Bí mật gây sợ hãi không cần phải giữ.",
        "Phát tán có thể làm tăng nguy cơ xâm hại.",
        "Em có quyền đặt giới hạn với cơ thể mình."
      ],
      "correctIndex": 3,
      "explanation": "Em có quyền đặt giới hạn với cơ thể mình.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-24-C",
      "topic": "bullying",
      "question": "Người khác ép em ôm dù em không muốn. Hành động nào KHÔNG an toàn?",
      "options": [
        "Nói không nếu an toàn và tìm người hỗ trợ",
        "Chấp nhận vì phải lịch sự",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể"
      ],
      "correctIndex": 1,
      "explanation": "Em có quyền đặt giới hạn với cơ thể mình.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-25-A",
      "topic": "bullying",
      "question": "Người lớn đầu tiên không tin khi em kể bị xâm hại. Em nên làm gì?",
      "options": [
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Tự đối chất với người gây hại",
        "Tiếp tục tìm người lớn đáng tin khác hoặc gọi 111",
        "Ngừng tìm hỗ trợ mãi mãi"
      ],
      "correctIndex": 2,
      "explanation": "Em vẫn có quyền được lắng nghe và bảo vệ.",
      "difficulty": "easy"
    },
    {
      "id": "Q-bullying-25-B",
      "topic": "bullying",
      "question": "Người lớn đầu tiên không tin khi em kể bị xâm hại. Vì sao cách xử lý sau phù hợp: tiếp tục tìm người lớn đáng tin khác hoặc gọi 111?",
      "options": [
        "Em vẫn có quyền được lắng nghe và bảo vệ.",
        "Mật khẩu bảo vệ tài khoản và dữ liệu cá nhân.",
        "Lời nói xúc phạm có thể gây tổn thương.",
        "Ép đưa tiền là hành vi cần được ngăn chặn."
      ],
      "correctIndex": 0,
      "explanation": "Em vẫn có quyền được lắng nghe và bảo vệ.",
      "difficulty": "medium"
    },
    {
      "id": "Q-bullying-25-C",
      "topic": "bullying",
      "question": "Người lớn đầu tiên không tin khi em kể bị xâm hại. Hành động nào KHÔNG an toàn?",
      "options": [
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Ngừng tìm hỗ trợ mãi mãi",
        "Tiếp tục tìm người lớn đáng tin khác hoặc gọi 111",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể"
      ],
      "correctIndex": 1,
      "explanation": "Em vẫn có quyền được lắng nghe và bảo vệ.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-01-A",
      "topic": "drugs",
      "question": "Bạn rủ thử chất lạ để vui. Em nên làm gì?",
      "options": [
        "Thử một lần",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Từ chối và rời khỏi tình huống",
        "Nhờ bạn thử trước"
      ],
      "correctIndex": 2,
      "explanation": "Chất không rõ nguồn gốc có thể gây ngộ độc hoặc lệ thuộc.",
      "difficulty": "easy"
    },
    {
      "id": "Q-drugs-01-B",
      "topic": "drugs",
      "question": "Bạn rủ thử chất lạ để vui. Vì sao cách xử lý sau phù hợp: từ chối và rời khỏi tình huống?",
      "options": [
        "Nguồn gốc tự nhiên không bảo đảm an toàn.",
        "Chất không rõ nguồn gốc có thể gây ngộ độc hoặc lệ thuộc.",
        "Thông tin đáng tin cậy giúp nhận biết và phòng ngừa rủi ro.",
        "Ngộ độc cần hỗ trợ y tế kịp thời."
      ],
      "correctIndex": 1,
      "explanation": "Chất không rõ nguồn gốc có thể gây ngộ độc hoặc lệ thuộc.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-01-C",
      "topic": "drugs",
      "question": "Bạn rủ thử chất lạ để vui. Hành động nào KHÔNG an toàn?",
      "options": [
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Từ chối và rời khỏi tình huống",
        "Thử một lần",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần"
      ],
      "correctIndex": 2,
      "explanation": "Chất không rõ nguồn gốc có thể gây ngộ độc hoặc lệ thuộc.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-02-A",
      "topic": "drugs",
      "question": "Người lạ mời viên kẹo không rõ nguồn. Em nên làm gì?",
      "options": [
        "Chia cho bạn khác",
        "Ăn thử",
        "Không nhận và báo người lớn khi nghi ngờ",
        "Không tìm trợ giúp dù tình huống nguy hiểm"
      ],
      "correctIndex": 2,
      "explanation": "Không thể xác định độ an toàn chỉ qua hình dáng.",
      "difficulty": "easy"
    },
    {
      "id": "Q-drugs-02-B",
      "topic": "drugs",
      "question": "Người lạ mời viên kẹo không rõ nguồn. Vì sao cách xử lý sau phù hợp: không nhận và báo người lớn khi nghi ngờ?",
      "options": [
        "Không thể xác định độ an toàn chỉ qua hình dáng.",
        "Người bất tỉnh cần được cấp cứu ngay.",
        "Thuốc phải được sử dụng phù hợp với chỉ định và tình trạng sức khỏe.",
        "Giữ bí mật không làm mất nguy cơ sức khỏe."
      ],
      "correctIndex": 0,
      "explanation": "Không thể xác định độ an toàn chỉ qua hình dáng.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-02-C",
      "topic": "drugs",
      "question": "Người lạ mời viên kẹo không rõ nguồn. Hành động nào KHÔNG an toàn?",
      "options": [
        "Không nhận và báo người lớn khi nghi ngờ",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Ăn thử",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần"
      ],
      "correctIndex": 2,
      "explanation": "Không thể xác định độ an toàn chỉ qua hình dáng.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-03-A",
      "topic": "drugs",
      "question": "Bạn rủ hút thuốc lá điện tử. Em nên làm gì?",
      "options": [
        "Dùng chung thiết bị",
        "Thử vì có mùi thơm",
        "Từ chối và tránh nơi sử dụng",
        "Không tìm trợ giúp dù tình huống nguy hiểm"
      ],
      "correctIndex": 2,
      "explanation": "Thuốc lá điện tử có thể chứa nicotine và chất gây hại.",
      "difficulty": "easy"
    },
    {
      "id": "Q-drugs-03-B",
      "topic": "drugs",
      "question": "Bạn rủ hút thuốc lá điện tử. Vì sao cách xử lý sau phù hợp: từ chối và tránh nơi sử dụng?",
      "options": [
        "Vật sắc nhọn đã qua sử dụng có thể gây thương tích và lây nhiễm.",
        "Thuốc lá điện tử có thể chứa nicotine và chất gây hại.",
        "Người có trách nhiệm có thể xử lý an toàn.",
        "Đồ uống không rõ nguồn có thể bị pha chất có hại."
      ],
      "correctIndex": 1,
      "explanation": "Thuốc lá điện tử có thể chứa nicotine và chất gây hại.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-03-C",
      "topic": "drugs",
      "question": "Bạn rủ hút thuốc lá điện tử. Hành động nào KHÔNG an toàn?",
      "options": [
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Từ chối và tránh nơi sử dụng",
        "Thử vì có mùi thơm"
      ],
      "correctIndex": 3,
      "explanation": "Thuốc lá điện tử có thể chứa nicotine và chất gây hại.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-04-A",
      "topic": "drugs",
      "question": "Thấy gói bột lạ trong sân trường. Em nên làm gì?",
      "options": [
        "Không chạm, báo giáo viên",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Mang về nhà",
        "Ngửi thử"
      ],
      "correctIndex": 0,
      "explanation": "Chất lạ có thể gây nguy hiểm khi tiếp xúc.",
      "difficulty": "easy"
    },
    {
      "id": "Q-drugs-04-B",
      "topic": "drugs",
      "question": "Thấy gói bột lạ trong sân trường. Vì sao cách xử lý sau phù hợp: không chạm, báo giáo viên?",
      "options": [
        "Chất lạ có thể gây nguy hiểm khi tiếp xúc.",
        "Khó thở là dấu hiệu cần cấp cứu.",
        "Quá nhiều caffeine có thể gây tác hại sức khỏe.",
        "Giao dịch chất lạ có thể gây nguy hiểm và bị lợi dụng."
      ],
      "correctIndex": 0,
      "explanation": "Chất lạ có thể gây nguy hiểm khi tiếp xúc.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-04-C",
      "topic": "drugs",
      "question": "Thấy gói bột lạ trong sân trường. Hành động nào KHÔNG an toàn?",
      "options": [
        "Không chạm, báo giáo viên",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Ngửi thử"
      ],
      "correctIndex": 3,
      "explanation": "Chất lạ có thể gây nguy hiểm khi tiếp xúc.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-05-A",
      "topic": "drugs",
      "question": "Bạn nói ma túy chỉ nguy hiểm khi dùng nhiều. Em nên làm gì?",
      "options": [
        "Không tin lời đó và tìm thông tin đáng tin",
        "Khuyên người khác thử",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Thử ít để kiểm chứng"
      ],
      "correctIndex": 0,
      "explanation": "Ngộ độc và tác hại có thể xảy ra ngay cả lần đầu.",
      "difficulty": "easy"
    },
    {
      "id": "Q-drugs-05-B",
      "topic": "drugs",
      "question": "Bạn nói ma túy chỉ nguy hiểm khi dùng nhiều. Vì sao cách xử lý sau phù hợp: không tin lời đó và tìm thông tin đáng tin?",
      "options": [
        "Báo sớm giúp ngăn nguy cơ bị dụ dỗ.",
        "Không nên tham gia việc cất giữ chất không rõ nguồn.",
        "Cách ứng phó lành mạnh giúp giảm nguy cơ sử dụng chất có hại.",
        "Ngộ độc và tác hại có thể xảy ra ngay cả lần đầu."
      ],
      "correctIndex": 3,
      "explanation": "Ngộ độc và tác hại có thể xảy ra ngay cả lần đầu.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-05-C",
      "topic": "drugs",
      "question": "Bạn nói ma túy chỉ nguy hiểm khi dùng nhiều. Hành động nào KHÔNG an toàn?",
      "options": [
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Thử ít để kiểm chứng",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Không tin lời đó và tìm thông tin đáng tin"
      ],
      "correctIndex": 1,
      "explanation": "Ngộ độc và tác hại có thể xảy ra ngay cả lần đầu.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-06-A",
      "topic": "drugs",
      "question": "Bị ép thử chất lạ để gia nhập nhóm. Em nên làm gì?",
      "options": [
        "Ép bạn khác thử thay",
        "Thử để giữ tình bạn",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Từ chối, rời đi và báo người lớn"
      ],
      "correctIndex": 3,
      "explanation": "Tình bạn không đòi hỏi hành vi gây hại.",
      "difficulty": "easy"
    },
    {
      "id": "Q-drugs-06-B",
      "topic": "drugs",
      "question": "Bị ép thử chất lạ để gia nhập nhóm. Vì sao cách xử lý sau phù hợp: từ chối, rời đi và báo người lớn?",
      "options": [
        "Thông tin đáng tin cậy giúp nhận biết và phòng ngừa rủi ro.",
        "Hỗ trợ không kỳ thị giúp người gặp khó khăn tiếp cận điều trị.",
        "Tình bạn không đòi hỏi hành vi gây hại.",
        "Kỹ năng từ chối và rời tình huống giúp bảo vệ bản thân."
      ],
      "correctIndex": 2,
      "explanation": "Tình bạn không đòi hỏi hành vi gây hại.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-06-C",
      "topic": "drugs",
      "question": "Bị ép thử chất lạ để gia nhập nhóm. Hành động nào KHÔNG an toàn?",
      "options": [
        "Thử để giữ tình bạn",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Từ chối, rời đi và báo người lớn",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần"
      ],
      "correctIndex": 0,
      "explanation": "Tình bạn không đòi hỏi hành vi gây hại.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-07-A",
      "topic": "drugs",
      "question": "Có người nhờ chuyển gói đồ bí mật không rõ nội dung. Em nên làm gì?",
      "options": [
        "Từ chối và báo người lớn khi nghi ngờ",
        "Mở gói để nếm thử",
        "Nhận chuyển vì có tiền",
        "Không tìm trợ giúp dù tình huống nguy hiểm"
      ],
      "correctIndex": 0,
      "explanation": "Gói đồ không rõ nguồn có thể chứa chất nguy hiểm.",
      "difficulty": "easy"
    },
    {
      "id": "Q-drugs-07-B",
      "topic": "drugs",
      "question": "Có người nhờ chuyển gói đồ bí mật không rõ nội dung. Vì sao cách xử lý sau phù hợp: từ chối và báo người lớn khi nghi ngờ?",
      "options": [
        "Nguồn gốc tự nhiên không bảo đảm an toàn.",
        "Chất không rõ nguồn gốc có thể gây ngộ độc hoặc lệ thuộc.",
        "Gói đồ không rõ nguồn có thể chứa chất nguy hiểm.",
        "Giữ bí mật không làm mất nguy cơ sức khỏe."
      ],
      "correctIndex": 2,
      "explanation": "Gói đồ không rõ nguồn có thể chứa chất nguy hiểm.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-07-C",
      "topic": "drugs",
      "question": "Có người nhờ chuyển gói đồ bí mật không rõ nội dung. Hành động nào KHÔNG an toàn?",
      "options": [
        "Từ chối và báo người lớn khi nghi ngờ",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Nhận chuyển vì có tiền"
      ],
      "correctIndex": 3,
      "explanation": "Gói đồ không rõ nguồn có thể chứa chất nguy hiểm.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-08-A",
      "topic": "drugs",
      "question": "Thấy quảng cáo chất kích thích giúp học giỏi. Em nên làm gì?",
      "options": [
        "Không tin quảng cáo, hỏi người lớn hoặc nhân viên y tế",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Chia sẻ quảng cáo như lời khuyên",
        "Mua dùng trước kỳ thi"
      ],
      "correctIndex": 0,
      "explanation": "Chất kích thích không rõ nguồn có thể gây hại sức khỏe.",
      "difficulty": "easy"
    },
    {
      "id": "Q-drugs-08-B",
      "topic": "drugs",
      "question": "Thấy quảng cáo chất kích thích giúp học giỏi. Vì sao cách xử lý sau phù hợp: không tin quảng cáo, hỏi người lớn hoặc nhân viên y tế?",
      "options": [
        "Không thể xác định độ an toàn chỉ qua hình dáng.",
        "Người có trách nhiệm có thể xử lý an toàn.",
        "Chất kích thích không rõ nguồn có thể gây hại sức khỏe.",
        "Thuốc phải được sử dụng phù hợp với chỉ định và tình trạng sức khỏe."
      ],
      "correctIndex": 2,
      "explanation": "Chất kích thích không rõ nguồn có thể gây hại sức khỏe.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-08-C",
      "topic": "drugs",
      "question": "Thấy quảng cáo chất kích thích giúp học giỏi. Hành động nào KHÔNG an toàn?",
      "options": [
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Không tin quảng cáo, hỏi người lớn hoặc nhân viên y tế",
        "Mua dùng trước kỳ thi",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể"
      ],
      "correctIndex": 2,
      "explanation": "Chất kích thích không rõ nguồn có thể gây hại sức khỏe.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-09-A",
      "topic": "drugs",
      "question": "Bạn nghi bị ngộ độc sau khi dùng chất lạ. Em nên làm gì?",
      "options": [
        "Gọi 115, báo người lớn và làm theo hướng dẫn y tế",
        "Để bạn ngủ một mình",
        "Ép bạn nôn",
        "Không tìm trợ giúp dù tình huống nguy hiểm"
      ],
      "correctIndex": 0,
      "explanation": "Ngộ độc cần hỗ trợ y tế kịp thời.",
      "difficulty": "easy"
    },
    {
      "id": "Q-drugs-09-B",
      "topic": "drugs",
      "question": "Bạn nghi bị ngộ độc sau khi dùng chất lạ. Vì sao cách xử lý sau phù hợp: gọi 115, báo người lớn và làm theo hướng dẫn y tế?",
      "options": [
        "Thuốc lá điện tử có thể chứa nicotine và chất gây hại.",
        "Ngộ độc cần hỗ trợ y tế kịp thời.",
        "Vật sắc nhọn đã qua sử dụng có thể gây thương tích và lây nhiễm.",
        "Khó thở là dấu hiệu cần cấp cứu."
      ],
      "correctIndex": 1,
      "explanation": "Ngộ độc cần hỗ trợ y tế kịp thời.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-09-C",
      "topic": "drugs",
      "question": "Bạn nghi bị ngộ độc sau khi dùng chất lạ. Hành động nào KHÔNG an toàn?",
      "options": [
        "Để bạn ngủ một mình",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Gọi 115, báo người lớn và làm theo hướng dẫn y tế"
      ],
      "correctIndex": 0,
      "explanation": "Ngộ độc cần hỗ trợ y tế kịp thời.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-10-A",
      "topic": "drugs",
      "question": "Bạn bất tỉnh sau khi dùng chất lạ. Em nên làm gì?",
      "options": [
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Cho uống nước",
        "Gọi 115, kiểm tra nhịp thở và làm theo điều phối viên",
        "Bỏ đi vì sợ liên lụy"
      ],
      "correctIndex": 2,
      "explanation": "Người bất tỉnh cần được cấp cứu ngay.",
      "difficulty": "easy"
    },
    {
      "id": "Q-drugs-10-B",
      "topic": "drugs",
      "question": "Bạn bất tỉnh sau khi dùng chất lạ. Vì sao cách xử lý sau phù hợp: gọi 115, kiểm tra nhịp thở và làm theo điều phối viên?",
      "options": [
        "Người bất tỉnh cần được cấp cứu ngay.",
        "Báo sớm giúp ngăn nguy cơ bị dụ dỗ.",
        "Chất lạ có thể gây nguy hiểm khi tiếp xúc.",
        "Quá nhiều caffeine có thể gây tác hại sức khỏe."
      ],
      "correctIndex": 0,
      "explanation": "Người bất tỉnh cần được cấp cứu ngay.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-10-C",
      "topic": "drugs",
      "question": "Bạn bất tỉnh sau khi dùng chất lạ. Hành động nào KHÔNG an toàn?",
      "options": [
        "Gọi 115, kiểm tra nhịp thở và làm theo điều phối viên",
        "Cho uống nước",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể"
      ],
      "correctIndex": 1,
      "explanation": "Người bất tỉnh cần được cấp cứu ngay.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-11-A",
      "topic": "drugs",
      "question": "Có người mời đồ uống đã mở nắp ở nơi lạ. Em nên làm gì?",
      "options": [
        "Từ chối nếu không rõ nguồn gốc",
        "Uống vì miễn phí",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Đưa cho bạn uống thử"
      ],
      "correctIndex": 0,
      "explanation": "Đồ uống không rõ nguồn có thể bị pha chất có hại.",
      "difficulty": "easy"
    },
    {
      "id": "Q-drugs-11-B",
      "topic": "drugs",
      "question": "Có người mời đồ uống đã mở nắp ở nơi lạ. Vì sao cách xử lý sau phù hợp: từ chối nếu không rõ nguồn gốc?",
      "options": [
        "Kỹ năng từ chối và rời tình huống giúp bảo vệ bản thân.",
        "Không nên tham gia việc cất giữ chất không rõ nguồn.",
        "Đồ uống không rõ nguồn có thể bị pha chất có hại.",
        "Ngộ độc và tác hại có thể xảy ra ngay cả lần đầu."
      ],
      "correctIndex": 2,
      "explanation": "Đồ uống không rõ nguồn có thể bị pha chất có hại.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-11-C",
      "topic": "drugs",
      "question": "Có người mời đồ uống đã mở nắp ở nơi lạ. Hành động nào KHÔNG an toàn?",
      "options": [
        "Uống vì miễn phí",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Từ chối nếu không rõ nguồn gốc",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần"
      ],
      "correctIndex": 0,
      "explanation": "Đồ uống không rõ nguồn có thể bị pha chất có hại.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-12-A",
      "topic": "drugs",
      "question": "Bạn rủ mua chất lạ qua mạng. Em nên làm gì?",
      "options": [
        "Từ chối và báo người lớn",
        "Gửi địa chỉ nhà cho người bán",
        "Đặt mua thử",
        "Không tìm trợ giúp dù tình huống nguy hiểm"
      ],
      "correctIndex": 0,
      "explanation": "Giao dịch chất lạ có thể gây nguy hiểm và bị lợi dụng.",
      "difficulty": "easy"
    },
    {
      "id": "Q-drugs-12-B",
      "topic": "drugs",
      "question": "Bạn rủ mua chất lạ qua mạng. Vì sao cách xử lý sau phù hợp: từ chối và báo người lớn?",
      "options": [
        "Giao dịch chất lạ có thể gây nguy hiểm và bị lợi dụng.",
        "Tình bạn không đòi hỏi hành vi gây hại.",
        "Chất không rõ nguồn gốc có thể gây ngộ độc hoặc lệ thuộc.",
        "Thông tin đáng tin cậy giúp nhận biết và phòng ngừa rủi ro."
      ],
      "correctIndex": 0,
      "explanation": "Giao dịch chất lạ có thể gây nguy hiểm và bị lợi dụng.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-12-C",
      "topic": "drugs",
      "question": "Bạn rủ mua chất lạ qua mạng. Hành động nào KHÔNG an toàn?",
      "options": [
        "Từ chối và báo người lớn",
        "Đặt mua thử",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần"
      ],
      "correctIndex": 1,
      "explanation": "Giao dịch chất lạ có thể gây nguy hiểm và bị lợi dụng.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-13-A",
      "topic": "drugs",
      "question": "Bị căng thẳng vì học tập. Em nên làm gì?",
      "options": [
        "Nghỉ ngơi, vận động và chia sẻ với người đáng tin",
        "Tự dùng thuốc không có hướng dẫn",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Dùng chất lạ để quên lo"
      ],
      "correctIndex": 0,
      "explanation": "Cách ứng phó lành mạnh giúp giảm nguy cơ sử dụng chất có hại.",
      "difficulty": "easy"
    },
    {
      "id": "Q-drugs-13-B",
      "topic": "drugs",
      "question": "Bị căng thẳng vì học tập. Vì sao cách xử lý sau phù hợp: nghỉ ngơi, vận động và chia sẻ với người đáng tin?",
      "options": [
        "Không thể xác định độ an toàn chỉ qua hình dáng.",
        "Giữ bí mật không làm mất nguy cơ sức khỏe.",
        "Cách ứng phó lành mạnh giúp giảm nguy cơ sử dụng chất có hại.",
        "Gói đồ không rõ nguồn có thể chứa chất nguy hiểm."
      ],
      "correctIndex": 2,
      "explanation": "Cách ứng phó lành mạnh giúp giảm nguy cơ sử dụng chất có hại.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-13-C",
      "topic": "drugs",
      "question": "Bị căng thẳng vì học tập. Hành động nào KHÔNG an toàn?",
      "options": [
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Dùng chất lạ để quên lo",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Nghỉ ngơi, vận động và chia sẻ với người đáng tin"
      ],
      "correctIndex": 1,
      "explanation": "Cách ứng phó lành mạnh giúp giảm nguy cơ sử dụng chất có hại.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-14-A",
      "topic": "drugs",
      "question": "Bạn đang gặp vấn đề sử dụng chất gây nghiện. Em nên làm gì?",
      "options": [
        "Che giấu mọi nguy cơ",
        "Khuyến khích bạn tìm hỗ trợ từ gia đình và y tế",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Chế giễu bạn"
      ],
      "correctIndex": 1,
      "explanation": "Hỗ trợ không kỳ thị giúp người gặp khó khăn tiếp cận điều trị.",
      "difficulty": "easy"
    },
    {
      "id": "Q-drugs-14-B",
      "topic": "drugs",
      "question": "Bạn đang gặp vấn đề sử dụng chất gây nghiện. Vì sao cách xử lý sau phù hợp: khuyến khích bạn tìm hỗ trợ từ gia đình và y tế?",
      "options": [
        "Hỗ trợ không kỳ thị giúp người gặp khó khăn tiếp cận điều trị.",
        "Người có trách nhiệm có thể xử lý an toàn.",
        "Thuốc lá điện tử có thể chứa nicotine và chất gây hại.",
        "Chất kích thích không rõ nguồn có thể gây hại sức khỏe."
      ],
      "correctIndex": 0,
      "explanation": "Hỗ trợ không kỳ thị giúp người gặp khó khăn tiếp cận điều trị.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-14-C",
      "topic": "drugs",
      "question": "Bạn đang gặp vấn đề sử dụng chất gây nghiện. Hành động nào KHÔNG an toàn?",
      "options": [
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Khuyến khích bạn tìm hỗ trợ từ gia đình và y tế",
        "Chế giễu bạn"
      ],
      "correctIndex": 3,
      "explanation": "Hỗ trợ không kỳ thị giúp người gặp khó khăn tiếp cận điều trị.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-15-A",
      "topic": "drugs",
      "question": "Người bán nói sản phẩm có nguồn gốc tự nhiên nên an toàn. Em nên làm gì?",
      "options": [
        "Dùng liều lớn hơn",
        "Tin rằng tự nhiên luôn vô hại",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Không dùng khi chưa rõ thành phần và hướng dẫn"
      ],
      "correctIndex": 3,
      "explanation": "Nguồn gốc tự nhiên không bảo đảm an toàn.",
      "difficulty": "easy"
    },
    {
      "id": "Q-drugs-15-B",
      "topic": "drugs",
      "question": "Người bán nói sản phẩm có nguồn gốc tự nhiên nên an toàn. Vì sao cách xử lý sau phù hợp: không dùng khi chưa rõ thành phần và hướng dẫn?",
      "options": [
        "Nguồn gốc tự nhiên không bảo đảm an toàn.",
        "Chất lạ có thể gây nguy hiểm khi tiếp xúc.",
        "Ngộ độc cần hỗ trợ y tế kịp thời.",
        "Khó thở là dấu hiệu cần cấp cứu."
      ],
      "correctIndex": 0,
      "explanation": "Nguồn gốc tự nhiên không bảo đảm an toàn.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-15-C",
      "topic": "drugs",
      "question": "Người bán nói sản phẩm có nguồn gốc tự nhiên nên an toàn. Hành động nào KHÔNG an toàn?",
      "options": [
        "Không dùng khi chưa rõ thành phần và hướng dẫn",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Tin rằng tự nhiên luôn vô hại"
      ],
      "correctIndex": 3,
      "explanation": "Nguồn gốc tự nhiên không bảo đảm an toàn.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-16-A",
      "topic": "drugs",
      "question": "Có người mời dùng thuốc không phải của em. Em nên làm gì?",
      "options": [
        "Dùng theo lời bạn",
        "Từ chối và hỏi người lớn hoặc nhân viên y tế",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Chia thuốc cho cả nhóm"
      ],
      "correctIndex": 1,
      "explanation": "Thuốc phải được sử dụng phù hợp với chỉ định và tình trạng sức khỏe.",
      "difficulty": "easy"
    },
    {
      "id": "Q-drugs-16-B",
      "topic": "drugs",
      "question": "Có người mời dùng thuốc không phải của em. Vì sao cách xử lý sau phù hợp: từ chối và hỏi người lớn hoặc nhân viên y tế?",
      "options": [
        "Ngộ độc và tác hại có thể xảy ra ngay cả lần đầu.",
        "Báo sớm giúp ngăn nguy cơ bị dụ dỗ.",
        "Người bất tỉnh cần được cấp cứu ngay.",
        "Thuốc phải được sử dụng phù hợp với chỉ định và tình trạng sức khỏe."
      ],
      "correctIndex": 3,
      "explanation": "Thuốc phải được sử dụng phù hợp với chỉ định và tình trạng sức khỏe.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-16-C",
      "topic": "drugs",
      "question": "Có người mời dùng thuốc không phải của em. Hành động nào KHÔNG an toàn?",
      "options": [
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Dùng theo lời bạn",
        "Từ chối và hỏi người lớn hoặc nhân viên y tế"
      ],
      "correctIndex": 2,
      "explanation": "Thuốc phải được sử dụng phù hợp với chỉ định và tình trạng sức khỏe.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-17-A",
      "topic": "drugs",
      "question": "Thấy kim tiêm đã qua sử dụng. Em nên làm gì?",
      "options": [
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Dùng làm đồ chơi",
        "Tránh chạm và báo người có trách nhiệm",
        "Nhặt bằng tay trần"
      ],
      "correctIndex": 2,
      "explanation": "Vật sắc nhọn đã qua sử dụng có thể gây thương tích và lây nhiễm.",
      "difficulty": "easy"
    },
    {
      "id": "Q-drugs-17-B",
      "topic": "drugs",
      "question": "Thấy kim tiêm đã qua sử dụng. Vì sao cách xử lý sau phù hợp: tránh chạm và báo người có trách nhiệm?",
      "options": [
        "Tình bạn không đòi hỏi hành vi gây hại.",
        "Vật sắc nhọn đã qua sử dụng có thể gây thương tích và lây nhiễm.",
        "Kỹ năng từ chối và rời tình huống giúp bảo vệ bản thân.",
        "Đồ uống không rõ nguồn có thể bị pha chất có hại."
      ],
      "correctIndex": 1,
      "explanation": "Vật sắc nhọn đã qua sử dụng có thể gây thương tích và lây nhiễm.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-17-C",
      "topic": "drugs",
      "question": "Thấy kim tiêm đã qua sử dụng. Hành động nào KHÔNG an toàn?",
      "options": [
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Nhặt bằng tay trần",
        "Tránh chạm và báo người có trách nhiệm",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể"
      ],
      "correctIndex": 1,
      "explanation": "Vật sắc nhọn đã qua sử dụng có thể gây thương tích và lây nhiễm.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-18-A",
      "topic": "drugs",
      "question": "Nhóm bạn thách uống nhiều nước tăng lực. Em nên làm gì?",
      "options": [
        "Pha thêm chất kích thích",
        "Uống liên tục để thắng",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Từ chối thử thách và chọn đồ uống phù hợp"
      ],
      "correctIndex": 3,
      "explanation": "Quá nhiều caffeine có thể gây tác hại sức khỏe.",
      "difficulty": "easy"
    },
    {
      "id": "Q-drugs-18-B",
      "topic": "drugs",
      "question": "Nhóm bạn thách uống nhiều nước tăng lực. Vì sao cách xử lý sau phù hợp: từ chối thử thách và chọn đồ uống phù hợp?",
      "options": [
        "Gói đồ không rõ nguồn có thể chứa chất nguy hiểm.",
        "Quá nhiều caffeine có thể gây tác hại sức khỏe.",
        "Giao dịch chất lạ có thể gây nguy hiểm và bị lợi dụng.",
        "Chất không rõ nguồn gốc có thể gây ngộ độc hoặc lệ thuộc."
      ],
      "correctIndex": 1,
      "explanation": "Quá nhiều caffeine có thể gây tác hại sức khỏe.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-18-C",
      "topic": "drugs",
      "question": "Nhóm bạn thách uống nhiều nước tăng lực. Hành động nào KHÔNG an toàn?",
      "options": [
        "Từ chối thử thách và chọn đồ uống phù hợp",
        "Uống liên tục để thắng",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần"
      ],
      "correctIndex": 1,
      "explanation": "Quá nhiều caffeine có thể gây tác hại sức khỏe.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-19-A",
      "topic": "drugs",
      "question": "Người lạ hứa trả tiền nếu em giữ hộ chất lạ. Em nên làm gì?",
      "options": [
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Giấu trong cặp bạn",
        "Từ chối, tránh xa và báo người lớn",
        "Nhận giữ vì muốn có tiền"
      ],
      "correctIndex": 2,
      "explanation": "Không nên tham gia việc cất giữ chất không rõ nguồn.",
      "difficulty": "easy"
    },
    {
      "id": "Q-drugs-19-B",
      "topic": "drugs",
      "question": "Người lạ hứa trả tiền nếu em giữ hộ chất lạ. Vì sao cách xử lý sau phù hợp: từ chối, tránh xa và báo người lớn?",
      "options": [
        "Không nên tham gia việc cất giữ chất không rõ nguồn.",
        "Cách ứng phó lành mạnh giúp giảm nguy cơ sử dụng chất có hại.",
        "Không thể xác định độ an toàn chỉ qua hình dáng.",
        "Chất kích thích không rõ nguồn có thể gây hại sức khỏe."
      ],
      "correctIndex": 0,
      "explanation": "Không nên tham gia việc cất giữ chất không rõ nguồn.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-19-C",
      "topic": "drugs",
      "question": "Người lạ hứa trả tiền nếu em giữ hộ chất lạ. Hành động nào KHÔNG an toàn?",
      "options": [
        "Từ chối, tránh xa và báo người lớn",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Nhận giữ vì muốn có tiền"
      ],
      "correctIndex": 3,
      "explanation": "Không nên tham gia việc cất giữ chất không rõ nguồn.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-20-A",
      "topic": "drugs",
      "question": "Bạn muốn tìm kiến thức phòng chống ma túy. Em nên làm gì?",
      "options": [
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Tin mọi video trên mạng",
        "Tự thử để hiểu tác dụng",
        "Hỏi giáo viên, nhân viên y tế hoặc nguồn giáo dục chính thống"
      ],
      "correctIndex": 3,
      "explanation": "Thông tin đáng tin cậy giúp nhận biết và phòng ngừa rủi ro.",
      "difficulty": "easy"
    },
    {
      "id": "Q-drugs-20-B",
      "topic": "drugs",
      "question": "Bạn muốn tìm kiến thức phòng chống ma túy. Vì sao cách xử lý sau phù hợp: hỏi giáo viên, nhân viên y tế hoặc nguồn giáo dục chính thống?",
      "options": [
        "Thông tin đáng tin cậy giúp nhận biết và phòng ngừa rủi ro.",
        "Hỗ trợ không kỳ thị giúp người gặp khó khăn tiếp cận điều trị.",
        "Thuốc lá điện tử có thể chứa nicotine và chất gây hại.",
        "Ngộ độc cần hỗ trợ y tế kịp thời."
      ],
      "correctIndex": 0,
      "explanation": "Thông tin đáng tin cậy giúp nhận biết và phòng ngừa rủi ro.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-20-C",
      "topic": "drugs",
      "question": "Bạn muốn tìm kiến thức phòng chống ma túy. Hành động nào KHÔNG an toàn?",
      "options": [
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Tin mọi video trên mạng",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Hỏi giáo viên, nhân viên y tế hoặc nguồn giáo dục chính thống"
      ],
      "correctIndex": 1,
      "explanation": "Thông tin đáng tin cậy giúp nhận biết và phòng ngừa rủi ro.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-21-A",
      "topic": "drugs",
      "question": "Bạn rủ dùng chất lạ rồi nói không ai biết. Em nên làm gì?",
      "options": [
        "Từ chối và tìm người hỗ trợ",
        "Thử vì có thể giữ bí mật",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Giúp bạn che giấu"
      ],
      "correctIndex": 0,
      "explanation": "Giữ bí mật không làm mất nguy cơ sức khỏe.",
      "difficulty": "easy"
    },
    {
      "id": "Q-drugs-21-B",
      "topic": "drugs",
      "question": "Bạn rủ dùng chất lạ rồi nói không ai biết. Vì sao cách xử lý sau phù hợp: từ chối và tìm người hỗ trợ?",
      "options": [
        "Giữ bí mật không làm mất nguy cơ sức khỏe.",
        "Nguồn gốc tự nhiên không bảo đảm an toàn.",
        "Chất lạ có thể gây nguy hiểm khi tiếp xúc.",
        "Người bất tỉnh cần được cấp cứu ngay."
      ],
      "correctIndex": 0,
      "explanation": "Giữ bí mật không làm mất nguy cơ sức khỏe.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-21-C",
      "topic": "drugs",
      "question": "Bạn rủ dùng chất lạ rồi nói không ai biết. Hành động nào KHÔNG an toàn?",
      "options": [
        "Thử vì có thể giữ bí mật",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Từ chối và tìm người hỗ trợ"
      ],
      "correctIndex": 0,
      "explanation": "Giữ bí mật không làm mất nguy cơ sức khỏe.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-22-A",
      "topic": "drugs",
      "question": "Em lỡ nhận một món đồ nghi chứa chất nguy hiểm. Em nên làm gì?",
      "options": [
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Không dùng, không mở và báo người lớn ngay",
        "Nếm thử để nhận biết",
        "Chuyển cho bạn khác"
      ],
      "correctIndex": 1,
      "explanation": "Người có trách nhiệm có thể xử lý an toàn.",
      "difficulty": "easy"
    },
    {
      "id": "Q-drugs-22-B",
      "topic": "drugs",
      "question": "Em lỡ nhận một món đồ nghi chứa chất nguy hiểm. Vì sao cách xử lý sau phù hợp: không dùng, không mở và báo người lớn ngay?",
      "options": [
        "Thuốc phải được sử dụng phù hợp với chỉ định và tình trạng sức khỏe.",
        "Đồ uống không rõ nguồn có thể bị pha chất có hại.",
        "Người có trách nhiệm có thể xử lý an toàn.",
        "Ngộ độc và tác hại có thể xảy ra ngay cả lần đầu."
      ],
      "correctIndex": 2,
      "explanation": "Người có trách nhiệm có thể xử lý an toàn.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-22-C",
      "topic": "drugs",
      "question": "Em lỡ nhận một món đồ nghi chứa chất nguy hiểm. Hành động nào KHÔNG an toàn?",
      "options": [
        "Nếm thử để nhận biết",
        "Không dùng, không mở và báo người lớn ngay",
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần"
      ],
      "correctIndex": 0,
      "explanation": "Người có trách nhiệm có thể xử lý an toàn.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-23-A",
      "topic": "drugs",
      "question": "Bạn bị chóng mặt và khó thở sau khi hút chất lạ. Em nên làm gì?",
      "options": [
        "Gọi 115 và báo người lớn",
        "Cho hút thêm",
        "Bảo chạy bộ cho tỉnh",
        "Không tìm trợ giúp dù tình huống nguy hiểm"
      ],
      "correctIndex": 0,
      "explanation": "Khó thở là dấu hiệu cần cấp cứu.",
      "difficulty": "easy"
    },
    {
      "id": "Q-drugs-23-B",
      "topic": "drugs",
      "question": "Bạn bị chóng mặt và khó thở sau khi hút chất lạ. Vì sao cách xử lý sau phù hợp: gọi 115 và báo người lớn?",
      "options": [
        "Khó thở là dấu hiệu cần cấp cứu.",
        "Tình bạn không đòi hỏi hành vi gây hại.",
        "Giao dịch chất lạ có thể gây nguy hiểm và bị lợi dụng.",
        "Vật sắc nhọn đã qua sử dụng có thể gây thương tích và lây nhiễm."
      ],
      "correctIndex": 0,
      "explanation": "Khó thở là dấu hiệu cần cấp cứu.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-23-C",
      "topic": "drugs",
      "question": "Bạn bị chóng mặt và khó thở sau khi hút chất lạ. Hành động nào KHÔNG an toàn?",
      "options": [
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Gọi 115 và báo người lớn",
        "Cho hút thêm"
      ],
      "correctIndex": 3,
      "explanation": "Khó thở là dấu hiệu cần cấp cứu.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-24-A",
      "topic": "drugs",
      "question": "Thấy lời rủ rê sử dụng chất lạ trong nhóm chat. Em nên làm gì?",
      "options": [
        "Hẹn gặp người rủ",
        "Không tham gia, lưu thông tin nếu an toàn và báo người lớn",
        "Mời thêm bạn vào nhóm",
        "Không tìm trợ giúp dù tình huống nguy hiểm"
      ],
      "correctIndex": 1,
      "explanation": "Báo sớm giúp ngăn nguy cơ bị dụ dỗ.",
      "difficulty": "easy"
    },
    {
      "id": "Q-drugs-24-B",
      "topic": "drugs",
      "question": "Thấy lời rủ rê sử dụng chất lạ trong nhóm chat. Vì sao cách xử lý sau phù hợp: không tham gia, lưu thông tin nếu an toàn và báo người lớn?",
      "options": [
        "Báo sớm giúp ngăn nguy cơ bị dụ dỗ.",
        "Quá nhiều caffeine có thể gây tác hại sức khỏe.",
        "Gói đồ không rõ nguồn có thể chứa chất nguy hiểm.",
        "Cách ứng phó lành mạnh giúp giảm nguy cơ sử dụng chất có hại."
      ],
      "correctIndex": 0,
      "explanation": "Báo sớm giúp ngăn nguy cơ bị dụ dỗ.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-24-C",
      "topic": "drugs",
      "question": "Thấy lời rủ rê sử dụng chất lạ trong nhóm chat. Hành động nào KHÔNG an toàn?",
      "options": [
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Mời thêm bạn vào nhóm",
        "Không tham gia, lưu thông tin nếu an toàn và báo người lớn",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần"
      ],
      "correctIndex": 1,
      "explanation": "Báo sớm giúp ngăn nguy cơ bị dụ dỗ.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-25-A",
      "topic": "drugs",
      "question": "Bạn muốn từ chối lời mời dùng chất gây nghiện. Em nên làm gì?",
      "options": [
        "Đồng ý vì ngại",
        "Không tìm trợ giúp dù tình huống nguy hiểm",
        "Ở lại để bị thuyết phục tiếp",
        "Nói rõ không, rời đi và tìm người hỗ trợ"
      ],
      "correctIndex": 3,
      "explanation": "Kỹ năng từ chối và rời tình huống giúp bảo vệ bản thân.",
      "difficulty": "easy"
    },
    {
      "id": "Q-drugs-25-B",
      "topic": "drugs",
      "question": "Bạn muốn từ chối lời mời dùng chất gây nghiện. Vì sao cách xử lý sau phù hợp: nói rõ không, rời đi và tìm người hỗ trợ?",
      "options": [
        "Chất kích thích không rõ nguồn có thể gây hại sức khỏe.",
        "Kỹ năng từ chối và rời tình huống giúp bảo vệ bản thân.",
        "Không nên tham gia việc cất giữ chất không rõ nguồn.",
        "Hỗ trợ không kỳ thị giúp người gặp khó khăn tiếp cận điều trị."
      ],
      "correctIndex": 1,
      "explanation": "Kỹ năng từ chối và rời tình huống giúp bảo vệ bản thân.",
      "difficulty": "medium"
    },
    {
      "id": "Q-drugs-25-C",
      "topic": "drugs",
      "question": "Bạn muốn từ chối lời mời dùng chất gây nghiện. Hành động nào KHÔNG an toàn?",
      "options": [
        "Giữ khoảng cách với nguồn nguy hiểm nếu có thể",
        "Tìm sự trợ giúp của người có trách nhiệm khi cần",
        "Nói rõ không, rời đi và tìm người hỗ trợ",
        "Đồng ý vì ngại"
      ],
      "correctIndex": 3,
      "explanation": "Kỹ năng từ chối và rời tình huống giúp bảo vệ bản thân.",
      "difficulty": "medium"
    }
  ],
  "scenarios": [
    {
      "id": "S-water-01",
      "topic": "water",
      "question": "Tình huống: Bạn rủ bơi ở ao vắng. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Bơi thử sát bờ",
        "Đi bơi cùng bạn nhỏ mà không báo ai",
        "Từ chối và chọn nơi bơi có người giám sát"
      ],
      "correctIndex": 3,
      "explanation": "Ao vắng có thể sâu bất ngờ và không có người cứu hộ.",
      "difficulty": "application"
    },
    {
      "id": "S-water-02",
      "topic": "water",
      "question": "Tình huống: Đi thuyền qua sông. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Đợi thuyền gặp sự cố mới mặc",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Mặc áo phao đúng kích cỡ và cài khóa",
        "Chỉ cầm áo phao trên tay"
      ],
      "correctIndex": 2,
      "explanation": "Áo phao được mặc đúng cách giúp nổi khi rơi xuống nước.",
      "difficulty": "application"
    },
    {
      "id": "S-water-03",
      "topic": "water",
      "question": "Tình huống: Thấy bạn chìm dưới nước. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Hô cứu, gọi người lớn và 112 hoặc 115, đưa vật nổi từ nơi an toàn",
        "Đứng sát mép nước kéo bạn bằng tay",
        "Nhảy xuống cứu ngay"
      ],
      "correctIndex": 1,
      "explanation": "Cứu từ vị trí an toàn tránh phát sinh thêm nạn nhân.",
      "difficulty": "application"
    },
    {
      "id": "S-water-04",
      "topic": "water",
      "question": "Tình huống: Bơi ở hồ có biển cấm. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Chỉ bơi khi không có ai nhìn",
        "Không xuống nước",
        "Bơi nhanh rồi lên",
        "Bỏ qua nguy cơ và không thông báo cho ai"
      ],
      "correctIndex": 1,
      "explanation": "Biển cấm cảnh báo nguy cơ mất an toàn.",
      "difficulty": "application"
    },
    {
      "id": "S-water-05",
      "topic": "water",
      "question": "Tình huống: Trời có sấm sét khi đang bơi. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Tiếp tục bơi",
        "Trú dưới cây cao cạnh hồ",
        "Rời nước và tìm nơi trú an toàn",
        "Bỏ qua nguy cơ và không thông báo cho ai"
      ],
      "correctIndex": 2,
      "explanation": "Sét có thể gây nguy hiểm ở vùng nước và nơi trống trải.",
      "difficulty": "application"
    },
    {
      "id": "S-water-06",
      "topic": "water",
      "question": "Tình huống: Chân bị chuột rút khi bơi. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Cố lặn xuống đáy",
        "Bình tĩnh, cố nổi và ra hiệu cầu cứu",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Vùng vẫy thật mạnh"
      ],
      "correctIndex": 1,
      "explanation": "Giữ nổi và gọi trợ giúp giúp giảm nguy cơ kiệt sức.",
      "difficulty": "application"
    },
    {
      "id": "S-water-07",
      "topic": "water",
      "question": "Tình huống: Bị dòng nước cuốn xa bờ biển. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Cố bơi ngược dòng bằng mọi giá",
        "Lặn sâu để tránh dòng",
        "Giữ nổi, gọi cứu hộ, nếu đủ sức bơi song song bờ để thoát dòng chảy xa bờ",
        "Bỏ qua nguy cơ và không thông báo cho ai"
      ],
      "correctIndex": 2,
      "explanation": "Chống dòng trực diện dễ làm kiệt sức.",
      "difficulty": "application"
    },
    {
      "id": "S-water-08",
      "topic": "water",
      "question": "Tình huống: Đi qua cầu tràn đang ngập. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Đi theo xe phía trước",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Không vượt qua và tìm đường an toàn",
        "Lội thử để đo độ sâu"
      ],
      "correctIndex": 2,
      "explanation": "Nước chảy có thể cuốn người dù nhìn có vẻ nông.",
      "difficulty": "application"
    },
    {
      "id": "S-water-09",
      "topic": "water",
      "question": "Tình huống: Chơi gần giếng không có nắp. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Cúi sát miệng giếng",
        "Thả bạn xuống lấy đồ",
        "Rời xa và báo người lớn",
        "Bỏ qua nguy cơ và không thông báo cho ai"
      ],
      "correctIndex": 2,
      "explanation": "Giếng hở có nguy cơ ngã và mắc kẹt.",
      "difficulty": "application"
    },
    {
      "id": "S-water-10",
      "topic": "water",
      "question": "Tình huống: Đồ chơi rơi xuống ao. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Nhờ người lớn xử lý",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Tự lội xuống lấy",
        "Nhoài người qua bờ trơn"
      ],
      "correctIndex": 0,
      "explanation": "Bờ trơn và nước sâu có thể gây ngã.",
      "difficulty": "application"
    },
    {
      "id": "S-water-11",
      "topic": "water",
      "question": "Tình huống: Mới học bơi. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Học với giáo viên tại nơi an toàn",
        "Tập nín thở một mình dưới nước",
        "Tự tập ở sông",
        "Bỏ qua nguy cơ và không thông báo cho ai"
      ],
      "correctIndex": 0,
      "explanation": "Người hướng dẫn giúp phát hiện nguy hiểm và hỗ trợ.",
      "difficulty": "application"
    },
    {
      "id": "S-water-12",
      "topic": "water",
      "question": "Tình huống: Bạn thách thi nín thở dưới nước. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Cố nhịn thở lâu nhất",
        "Thở nhanh nhiều lần trước khi lặn",
        "Từ chối trò chơi",
        "Bỏ qua nguy cơ và không thông báo cho ai"
      ],
      "correctIndex": 2,
      "explanation": "Thi nín thở có thể gây mất ý thức dưới nước.",
      "difficulty": "application"
    },
    {
      "id": "S-water-13",
      "topic": "water",
      "question": "Tình huống: Bể bơi đông người. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Xô đẩy nhau",
        "Tuân thủ nội quy và quan sát vị trí cứu hộ",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Nhảy vào chỗ đông người"
      ],
      "correctIndex": 1,
      "explanation": "Tuân thủ nội quy giảm va chạm và tai nạn.",
      "difficulty": "application"
    },
    {
      "id": "S-water-14",
      "topic": "water",
      "question": "Tình huống: Không biết độ sâu của nước. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Nhờ bạn thử nhảy trước",
        "Nhảy đầu trước",
        "Không nhảy hoặc lặn đầu xuống"
      ],
      "correctIndex": 3,
      "explanation": "Đáy nông hoặc vật cản có thể gây chấn thương.",
      "difficulty": "application"
    },
    {
      "id": "S-water-15",
      "topic": "water",
      "question": "Tình huống: Đường ven kênh trơn sau mưa. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Đi xa mép kênh",
        "Chạy sát bờ",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Đùa giỡn đẩy nhau"
      ],
      "correctIndex": 0,
      "explanation": "Mặt đường trơn làm tăng nguy cơ ngã xuống nước.",
      "difficulty": "application"
    },
    {
      "id": "S-water-16",
      "topic": "water",
      "question": "Tình huống: Đi chơi biển cùng gia đình. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Bơi ở vùng có cờ cảnh báo nguy hiểm",
        "Bơi vượt phao giới hạn",
        "Bơi trong vùng được phép và có cứu hộ"
      ],
      "correctIndex": 3,
      "explanation": "Vùng được quản lý giúp giảm nguy cơ gặp dòng chảy nguy hiểm.",
      "difficulty": "application"
    },
    {
      "id": "S-water-17",
      "topic": "water",
      "question": "Tình huống: Em thấy mệt khi bơi. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Dừng bơi, lên bờ nghỉ hoặc gọi hỗ trợ",
        "Giấu tình trạng mệt",
        "Cố bơi thêm nhiều vòng"
      ],
      "correctIndex": 1,
      "explanation": "Mệt mỏi làm giảm khả năng giữ nổi.",
      "difficulty": "application"
    },
    {
      "id": "S-water-18",
      "topic": "water",
      "question": "Tình huống: Phao đồ chơi bị xì hơi. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Tiếp tục dựa vào phao",
        "Bơi ra vùng sâu",
        "Ra khỏi nước và báo người lớn",
        "Bỏ qua nguy cơ và không thông báo cho ai"
      ],
      "correctIndex": 2,
      "explanation": "Phao đồ chơi không thay thế áo phao cứu sinh.",
      "difficulty": "application"
    },
    {
      "id": "S-water-19",
      "topic": "water",
      "question": "Tình huống: Bạn đùa kéo chân dưới nước. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Yêu cầu dừng và báo người giám sát",
        "Coi là trò chơi vô hại",
        "Kéo chân bạn lại",
        "Bỏ qua nguy cơ và không thông báo cho ai"
      ],
      "correctIndex": 0,
      "explanation": "Kéo chân có thể khiến người khác mất khả năng nổi.",
      "difficulty": "application"
    },
    {
      "id": "S-water-20",
      "topic": "water",
      "question": "Tình huống: Nhà có trẻ nhỏ và thùng nước. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Cho trẻ chơi cạnh thùng một mình",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Để thùng mở",
        "Nhờ người lớn đậy kín hoặc đổ nước khi không dùng"
      ],
      "correctIndex": 3,
      "explanation": "Trẻ nhỏ có thể đuối nước ngay trong vật chứa nước.",
      "difficulty": "application"
    },
    {
      "id": "S-water-21",
      "topic": "water",
      "question": "Tình huống: Mưa lũ gần nhà. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Ra xem nước lũ sát bờ",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Tuân thủ hướng dẫn sơ tán, tránh vùng ngập",
        "Bơi qua vùng ngập"
      ],
      "correctIndex": 2,
      "explanation": "Nước lũ có dòng chảy mạnh và vật cản khó thấy.",
      "difficulty": "application"
    },
    {
      "id": "S-water-22",
      "topic": "water",
      "question": "Tình huống: Người vừa được đưa khỏi nước không thở bình thường. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Chờ tự tỉnh",
        "Gọi 115, nhờ người biết sơ cứu hồi sức và làm theo điều phối viên",
        "Dốc ngược người để đổ nước"
      ],
      "correctIndex": 2,
      "explanation": "Hồi sức kịp thời quan trọng hơn việc cố đổ nước ra.",
      "difficulty": "application"
    },
    {
      "id": "S-water-23",
      "topic": "water",
      "question": "Tình huống: Bạn vừa suýt đuối nước và còn ho khó thở. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Báo người lớn và gọi 115",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Để bạn về một mình",
        "Cho bạn bơi tiếp"
      ],
      "correctIndex": 0,
      "explanation": "Khó thở sau sự cố dưới nước cần đánh giá y tế khẩn cấp.",
      "difficulty": "application"
    },
    {
      "id": "S-water-24",
      "topic": "water",
      "question": "Tình huống: Đi dã ngoại gần hồ. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Thống nhất khu vực an toàn và người giám sát",
        "Chơi sát mép nước",
        "Tách nhóm tự đi xuống hồ",
        "Bỏ qua nguy cơ và không thông báo cho ai"
      ],
      "correctIndex": 0,
      "explanation": "Kế hoạch giám sát giúp phát hiện và ngăn tai nạn.",
      "difficulty": "application"
    },
    {
      "id": "S-water-25",
      "topic": "water",
      "question": "Tình huống: Thấy nắp cống mất sau mưa. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Thử bước qua",
        "Tránh xa và báo người có trách nhiệm",
        "Thò chân kiểm tra"
      ],
      "correctIndex": 2,
      "explanation": "Cống hở có thể hút hoặc làm người ngã xuống.",
      "difficulty": "application"
    },
    {
      "id": "S-fire-01",
      "topic": "fire",
      "question": "Tình huống: Ngửi thấy mùi gas trong nhà. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Dùng bật lửa kiểm tra",
        "Bật công tắc điện",
        "Rời nơi nguy hiểm, báo người lớn và gọi hỗ trợ từ ngoài"
      ],
      "correctIndex": 3,
      "explanation": "Tia lửa có thể gây cháy nổ khi có khí gas.",
      "difficulty": "application"
    },
    {
      "id": "S-fire-02",
      "topic": "fire",
      "question": "Tình huống: Phát hiện cháy ở trường. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Trốn trong nhà vệ sinh",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Báo động, thoát theo hướng dẫn và gọi 114 từ nơi an toàn",
        "Quay lại lấy cặp"
      ],
      "correctIndex": 2,
      "explanation": "Thoát sớm giúp tránh khói và lửa.",
      "difficulty": "application"
    },
    {
      "id": "S-fire-03",
      "topic": "fire",
      "question": "Tình huống: Cháy ở nhà cao tầng. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Dùng cầu thang thoát hiểm nếu an toàn",
        "Đi thang máy",
        "Chạy lên mái bất kể hướng dẫn"
      ],
      "correctIndex": 1,
      "explanation": "Thang máy có thể mất điện hoặc nhiễm khói.",
      "difficulty": "application"
    },
    {
      "id": "S-fire-04",
      "topic": "fire",
      "question": "Tình huống: Khói trên hành lang thoát nạn. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Di chuyển thấp theo lối còn an toàn, tránh vùng khói dày",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Núp chờ trong hành lang",
        "Đứng thẳng chạy qua khói dày"
      ],
      "correctIndex": 0,
      "explanation": "Khói nóng và khí độc thường tích tụ phía trên.",
      "difficulty": "application"
    },
    {
      "id": "S-fire-05",
      "topic": "fire",
      "question": "Tình huống: Cửa thoát ra ngoài nóng bất thường. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Mở cửa thật nhanh",
        "Đập cửa rồi lao ra",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Không mở cửa, tìm lối khác hoặc báo vị trí cho cứu hộ"
      ],
      "correctIndex": 3,
      "explanation": "Cửa nóng có thể báo hiệu lửa phía bên kia.",
      "difficulty": "application"
    },
    {
      "id": "S-fire-06",
      "topic": "fire",
      "question": "Tình huống: Bị kẹt trong phòng khi cháy. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Đóng cửa ngăn khói, gọi 114 và ra hiệu từ cửa sổ an toàn",
        "Trốn dưới giường không báo ai",
        "Nhảy từ tầng cao"
      ],
      "correctIndex": 1,
      "explanation": "Cứu hộ cần biết vị trí người mắc kẹt.",
      "difficulty": "application"
    },
    {
      "id": "S-fire-07",
      "topic": "fire",
      "question": "Tình huống: Quần áo bắt lửa. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Chạy thật nhanh",
        "Trốn trong tủ",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Dừng lại, nằm xuống và lăn để dập lửa"
      ],
      "correctIndex": 3,
      "explanation": "Chạy làm lửa bùng mạnh hơn.",
      "difficulty": "application"
    },
    {
      "id": "S-fire-08",
      "topic": "fire",
      "question": "Tình huống: Ổ cắm có tia lửa. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Tránh chạm, báo người lớn ngắt điện an toàn",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Dùng tay rút dây đang cháy",
        "Đổ nước vào ổ cắm"
      ],
      "correctIndex": 0,
      "explanation": "Điện có thể gây giật và cháy.",
      "difficulty": "application"
    },
    {
      "id": "S-fire-09",
      "topic": "fire",
      "question": "Tình huống: Dầu ăn trong chảo bốc cháy. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Lùi xa, báo người lớn và thoát nếu không an toàn",
        "Đổ nước vào chảo",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Bê chảo đang cháy chạy ra ngoài"
      ],
      "correctIndex": 0,
      "explanation": "Nước gặp dầu nóng có thể làm lửa bùng mạnh.",
      "difficulty": "application"
    },
    {
      "id": "S-fire-10",
      "topic": "fire",
      "question": "Tình huống: Điện thoại đang sạc nóng bất thường. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Tiếp tục sạc qua đêm",
        "Ngừng sử dụng và báo người lớn xử lý an toàn",
        "Đặt dưới gối"
      ],
      "correctIndex": 2,
      "explanation": "Nhiệt bất thường có thể báo hiệu sự cố pin.",
      "difficulty": "application"
    },
    {
      "id": "S-fire-11",
      "topic": "fire",
      "question": "Tình huống: Dây điện bị bong vỏ. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Dùng tay thử điện",
        "Quấn giấy ướt quanh dây",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Không chạm và báo người lớn"
      ],
      "correctIndex": 3,
      "explanation": "Dây hở có thể gây điện giật.",
      "difficulty": "application"
    },
    {
      "id": "S-fire-12",
      "topic": "fire",
      "question": "Tình huống: Thấy bạn nghịch diêm. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Đốt gần rèm cửa",
        "Tham gia đốt thử",
        "Khuyên dừng và báo người lớn"
      ],
      "correctIndex": 3,
      "explanation": "Nguồn lửa nhỏ có thể gây cháy lớn.",
      "difficulty": "application"
    },
    {
      "id": "S-fire-13",
      "topic": "fire",
      "question": "Tình huống: Diễn tập thoát nạn ở trường. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Chạy đua ra cửa",
        "Thực hiện nghiêm túc theo hướng dẫn",
        "Ở lại lớp chơi"
      ],
      "correctIndex": 2,
      "explanation": "Diễn tập giúp ghi nhớ lối thoát và điểm tập kết.",
      "difficulty": "application"
    },
    {
      "id": "S-fire-14",
      "topic": "fire",
      "question": "Tình huống: Đã ra khỏi nhà đang cháy. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Vào lấy điện thoại",
        "Ở nơi an toàn, không quay lại",
        "Vào tìm đồ chơi"
      ],
      "correctIndex": 2,
      "explanation": "Quay lại đám cháy có thể gây mắc kẹt.",
      "difficulty": "application"
    },
    {
      "id": "S-fire-15",
      "topic": "fire",
      "question": "Tình huống: Thấy cửa thoát hiểm bị chặn. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Để nguyên",
        "Chất thêm đồ trước cửa",
        "Báo giáo viên hoặc người quản lý",
        "Bỏ qua nguy cơ và không thông báo cho ai"
      ],
      "correctIndex": 2,
      "explanation": "Lối thoát cần thông thoáng khi có sự cố.",
      "difficulty": "application"
    },
    {
      "id": "S-fire-16",
      "topic": "fire",
      "question": "Tình huống: Người lớn hỏi số cứu hỏa. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Gọi 114 khi có cháy và cung cấp địa chỉ",
        "Gọi đùa để thử",
        "Gọi số ngẫu nhiên",
        "Bỏ qua nguy cơ và không thông báo cho ai"
      ],
      "correctIndex": 0,
      "explanation": "Thông tin chính xác giúp lực lượng cứu hộ tiếp cận.",
      "difficulty": "application"
    },
    {
      "id": "S-fire-17",
      "topic": "fire",
      "question": "Tình huống: Có nhiều thiết bị công suất lớn chung ổ cắm. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Báo người lớn kiểm tra và tránh quá tải",
        "Che ổ cắm bằng vải",
        "Cắm thêm thiết bị"
      ],
      "correctIndex": 1,
      "explanation": "Quá tải có thể làm nóng dây và gây cháy.",
      "difficulty": "application"
    },
    {
      "id": "S-fire-18",
      "topic": "fire",
      "question": "Tình huống: Thấy pin bị phồng. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Ném vào lửa",
        "Không chọc thủng, báo người lớn xử lý",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Ép pin cho xẹp"
      ],
      "correctIndex": 1,
      "explanation": "Pin hỏng có thể cháy hoặc phát nổ.",
      "difficulty": "application"
    },
    {
      "id": "S-fire-19",
      "topic": "fire",
      "question": "Tình huống: Nghe chuông báo cháy. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Chờ thấy lửa mới đi",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Tắt chuông rồi tiếp tục học",
        "Bình tĩnh thoát theo hướng dẫn"
      ],
      "correctIndex": 3,
      "explanation": "Báo động có thể xuất hiện trước khi nhìn thấy lửa.",
      "difficulty": "application"
    },
    {
      "id": "S-fire-20",
      "topic": "fire",
      "question": "Tình huống: Bạn bị bỏng nhẹ do nhiệt. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Áp đá trực tiếp",
        "Bôi kem đánh răng",
        "Báo người lớn, làm mát dưới nước sạch mát chảy nhẹ khoảng 20 phút"
      ],
      "correctIndex": 3,
      "explanation": "Làm mát đúng cách giảm tổn thương do nhiệt.",
      "difficulty": "application"
    },
    {
      "id": "S-fire-21",
      "topic": "fire",
      "question": "Tình huống: Bạn bị bỏng rộng hoặc sâu. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Gọi 115 và nhờ người lớn hỗ trợ",
        "Bóc quần áo dính vào vết bỏng",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Chọc vỡ bóng nước"
      ],
      "correctIndex": 0,
      "explanation": "Bỏng nặng cần chăm sóc y tế khẩn cấp.",
      "difficulty": "application"
    },
    {
      "id": "S-fire-22",
      "topic": "fire",
      "question": "Tình huống: Thấy bình chữa cháy ở trường. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Xịt thử vào bạn",
        "Tự lao vào đám cháy lớn",
        "Tìm hiểu hướng dẫn với người lớn, ưu tiên thoát nạn khi cháy"
      ],
      "correctIndex": 3,
      "explanation": "Bình chữa cháy không thay thế việc thoát nạn an toàn.",
      "difficulty": "application"
    },
    {
      "id": "S-fire-23",
      "topic": "fire",
      "question": "Tình huống: Đám đông chen ở cửa thoát hiểm. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Quay ngược dòng người",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Đi theo hàng và hướng dẫn, không xô đẩy",
        "Đẩy người phía trước"
      ],
      "correctIndex": 2,
      "explanation": "Chen lấn có thể làm ngã và cản trở thoát nạn.",
      "difficulty": "application"
    },
    {
      "id": "S-fire-24",
      "topic": "fire",
      "question": "Tình huống: Nến đang cháy gần giấy. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Đặt thêm giấy cạnh nến",
        "Để nến cháy khi đi ngủ",
        "Báo người lớn dập nến hoặc di chuyển vật dễ cháy an toàn",
        "Bỏ qua nguy cơ và không thông báo cho ai"
      ],
      "correctIndex": 2,
      "explanation": "Giấy dễ bắt lửa khi gần nguồn nhiệt.",
      "difficulty": "application"
    },
    {
      "id": "S-fire-25",
      "topic": "fire",
      "question": "Tình huống: Khói từ đám cháy ngoài đường. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Đến gần quay video",
        "Tránh xa, không tụ tập và báo 114 nếu cần",
        "Chặn đường xe cứu hỏa",
        "Bỏ qua nguy cơ và không thông báo cho ai"
      ],
      "correctIndex": 1,
      "explanation": "Khoảng cách an toàn và đường thông thoáng giúp cứu hộ.",
      "difficulty": "application"
    },
    {
      "id": "S-bullying-01",
      "topic": "bullying",
      "question": "Tình huống: Bạn bị chế giễu ngoại hình. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Nói không đồng ý nếu an toàn và báo người lớn đáng tin",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Chế giễu lại",
        "Im lặng chịu đựng vì nghĩ mình đáng bị"
      ],
      "correctIndex": 0,
      "explanation": "Mọi học sinh đều có quyền được tôn trọng.",
      "difficulty": "application"
    },
    {
      "id": "S-bullying-02",
      "topic": "bullying",
      "question": "Tình huống: Thấy bạn bị đánh. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Đứng quay video cổ vũ",
        "Lao vào đánh trả",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Tìm người lớn hỗ trợ và gọi khẩn cấp nếu nguy hiểm"
      ],
      "correctIndex": 3,
      "explanation": "Can thiệp an toàn tránh làm bạo lực leo thang.",
      "difficulty": "application"
    },
    {
      "id": "S-bullying-03",
      "topic": "bullying",
      "question": "Tình huống: Nhận tin nhắn đe dọa. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Đe dọa lại",
        "Hẹn gặp riêng người gửi",
        "Lưu bằng chứng nếu an toàn, chặn và báo người lớn"
      ],
      "correctIndex": 3,
      "explanation": "Bằng chứng và hỗ trợ giúp xử lý nguy cơ.",
      "difficulty": "application"
    },
    {
      "id": "S-bullying-04",
      "topic": "bullying",
      "question": "Tình huống: Người lạ xin ảnh riêng tư. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Từ chối, ngừng liên lạc và báo người lớn",
        "Giữ bí mật theo yêu cầu",
        "Gửi ảnh để được quà"
      ],
      "correctIndex": 1,
      "explanation": "Ảnh riêng tư có thể bị lợi dụng.",
      "difficulty": "application"
    },
    {
      "id": "S-bullying-05",
      "topic": "bullying",
      "question": "Tình huống: Bạn bị cô lập khỏi nhóm. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Cổ vũ việc cô lập",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Mời bạn tham gia và báo giáo viên nếu bị bắt nạt",
        "Lan truyền lời đồn"
      ],
      "correctIndex": 2,
      "explanation": "Sự hỗ trợ giúp giảm tổn thương và cô lập.",
      "difficulty": "application"
    },
    {
      "id": "S-bullying-06",
      "topic": "bullying",
      "question": "Tình huống: Người quen chạm vào vùng riêng tư khiến em khó chịu. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Giữ bí mật vì người đó quen biết",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Rời đi nếu có thể và kể với người lớn đáng tin",
        "Tự trách mình"
      ],
      "correctIndex": 2,
      "explanation": "Em có quyền được bảo vệ kể cả trước người quen.",
      "difficulty": "application"
    },
    {
      "id": "S-bullying-07",
      "topic": "bullying",
      "question": "Tình huống: Ai đó yêu cầu giữ bí mật về việc làm em sợ. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Giữ bí mật bằng mọi giá",
        "Kể với người lớn đáng tin",
        "Gặp lại người đó một mình"
      ],
      "correctIndex": 2,
      "explanation": "Bí mật gây sợ hãi không cần phải giữ.",
      "difficulty": "application"
    },
    {
      "id": "S-bullying-08",
      "topic": "bullying",
      "question": "Tình huống: Bạn bị ép đưa tiền. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Tiếp tục đưa tiền mà không tìm hỗ trợ",
        "Tìm nơi an toàn và báo giáo viên hoặc gia đình",
        "Hẹn đánh nhau",
        "Bỏ qua nguy cơ và không thông báo cho ai"
      ],
      "correctIndex": 1,
      "explanation": "Ép đưa tiền là hành vi cần được ngăn chặn.",
      "difficulty": "application"
    },
    {
      "id": "S-bullying-09",
      "topic": "bullying",
      "question": "Tình huống: Bị tung tin sai trên mạng. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Đăng thông tin riêng của đối phương",
        "Chia sẻ tin sai khác",
        "Lưu bằng chứng, báo cáo bài viết và nhờ hỗ trợ"
      ],
      "correctIndex": 3,
      "explanation": "Đáp trả bằng tin sai làm tăng tổn thương.",
      "difficulty": "application"
    },
    {
      "id": "S-bullying-10",
      "topic": "bullying",
      "question": "Tình huống: Người lạ hẹn gặp qua mạng. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Không gặp riêng và báo người lớn",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Đi gặp mà không báo ai",
        "Gửi địa chỉ nhà"
      ],
      "correctIndex": 0,
      "explanation": "Danh tính trực tuyến có thể không đúng sự thật.",
      "difficulty": "application"
    },
    {
      "id": "S-bullying-11",
      "topic": "bullying",
      "question": "Tình huống: Bạn kể bị xâm hại. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Lắng nghe, tin tưởng và giúp bạn tìm người lớn hỗ trợ",
        "Trách bạn",
        "Kể công khai cho cả lớp",
        "Bỏ qua nguy cơ và không thông báo cho ai"
      ],
      "correctIndex": 0,
      "explanation": "Tôn trọng và bảo mật giúp bạn tiếp cận hỗ trợ.",
      "difficulty": "application"
    },
    {
      "id": "S-bullying-12",
      "topic": "bullying",
      "question": "Tình huống: Bạn bị ép tham gia trò nguy hiểm. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Từ chối, rời đi và tìm hỗ trợ",
        "Ép người khác làm thay",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Làm theo để được kết bạn"
      ],
      "correctIndex": 0,
      "explanation": "Không cần chấp nhận nguy hiểm để được công nhận.",
      "difficulty": "application"
    },
    {
      "id": "S-bullying-13",
      "topic": "bullying",
      "question": "Tình huống: Ai đó đăng ảnh em không đồng ý. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Yêu cầu gỡ nếu an toàn và báo cáo với người lớn",
        "Đăng ảnh riêng tư của họ",
        "Chấp nhận vì không có quyền phản đối"
      ],
      "correctIndex": 1,
      "explanation": "Quyền riêng tư cần được tôn trọng.",
      "difficulty": "application"
    },
    {
      "id": "S-bullying-14",
      "topic": "bullying",
      "question": "Tình huống: Bạn dùng biệt danh xúc phạm. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Đặt biệt danh xúc phạm lại",
        "Yêu cầu dừng và tìm hỗ trợ nếu tiếp diễn",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Khuyến khích cả lớp gọi theo"
      ],
      "correctIndex": 1,
      "explanation": "Lời nói xúc phạm có thể gây tổn thương.",
      "difficulty": "application"
    },
    {
      "id": "S-bullying-15",
      "topic": "bullying",
      "question": "Tình huống: Bị chặn đường sau giờ học. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Thách thức nhóm đang chặn đường",
        "Đi vào chỗ vắng",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Đi về nơi đông người, báo người lớn hoặc gọi 113 khi nguy hiểm"
      ],
      "correctIndex": 3,
      "explanation": "Nơi có người hỗ trợ giúp giảm nguy cơ.",
      "difficulty": "application"
    },
    {
      "id": "S-bullying-16",
      "topic": "bullying",
      "question": "Tình huống: Một nhóm lập tài khoản giả mạo bạn. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Báo cáo tài khoản và lưu bằng chứng",
        "Tạo tài khoản giả trả đũa",
        "Chia sẻ mật khẩu để nhờ bạn xử lý",
        "Bỏ qua nguy cơ và không thông báo cho ai"
      ],
      "correctIndex": 0,
      "explanation": "Bảo vệ tài khoản và bằng chứng giúp xử lý giả mạo.",
      "difficulty": "application"
    },
    {
      "id": "S-bullying-17",
      "topic": "bullying",
      "question": "Tình huống: Bạn có dấu hiệu buồn sợ vì bị bắt nạt. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Chê bạn yếu đuối",
        "Hỏi thăm riêng và khuyến khích tìm người hỗ trợ",
        "Ép bạn kể trước lớp",
        "Bỏ qua nguy cơ và không thông báo cho ai"
      ],
      "correctIndex": 1,
      "explanation": "Lắng nghe không phán xét giúp bạn cảm thấy an toàn.",
      "difficulty": "application"
    },
    {
      "id": "S-bullying-18",
      "topic": "bullying",
      "question": "Tình huống: Có người gửi nội dung tình dục không mong muốn. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Chuyển tiếp cho nhóm bạn",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Không phát tán, chặn và báo người lớn",
        "Tiếp tục trò chuyện riêng"
      ],
      "correctIndex": 2,
      "explanation": "Phát tán có thể làm tăng nguy cơ xâm hại.",
      "difficulty": "application"
    },
    {
      "id": "S-bullying-19",
      "topic": "bullying",
      "question": "Tình huống: Người khác đòi mật khẩu để chứng minh tình bạn. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Gửi mật khẩu",
        "Từ chối và giữ mật khẩu riêng",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Đăng mật khẩu lên nhóm"
      ],
      "correctIndex": 1,
      "explanation": "Mật khẩu bảo vệ tài khoản và dữ liệu cá nhân.",
      "difficulty": "application"
    },
    {
      "id": "S-bullying-20",
      "topic": "bullying",
      "question": "Tình huống: Em cần hỗ trợ bảo vệ trẻ em. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Liên hệ người lớn đáng tin hoặc tổng đài 111",
        "Tự giải quyết mọi việc một mình",
        "Gọi số lạ không rõ nguồn"
      ],
      "correctIndex": 1,
      "explanation": "Tổng đài 111 hỗ trợ bảo vệ trẻ em.",
      "difficulty": "application"
    },
    {
      "id": "S-bullying-21",
      "topic": "bullying",
      "question": "Tình huống: Bạn bị phân biệt vì hoàn cảnh gia đình. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Hùa theo lời chê",
        "Đối xử tôn trọng và báo giáo viên khi cần",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Tách bạn khỏi nhóm"
      ],
      "correctIndex": 1,
      "explanation": "Hoàn cảnh gia đình không làm giảm quyền được tôn trọng.",
      "difficulty": "application"
    },
    {
      "id": "S-bullying-22",
      "topic": "bullying",
      "question": "Tình huống: Thấy cuộc cãi vã sắp thành đánh nhau. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Giữ khoảng cách và gọi người lớn",
        "Đứng giữa khi có nguy cơ bị thương",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Kích động đánh nhau"
      ],
      "correctIndex": 0,
      "explanation": "Hỗ trợ từ người có trách nhiệm giúp giảm nguy hiểm.",
      "difficulty": "application"
    },
    {
      "id": "S-bullying-23",
      "topic": "bullying",
      "question": "Tình huống: Người lạ cho quà để dụ đi theo. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Giữ kín cuộc gặp",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Đi theo nhận quà",
        "Từ chối, đi về nơi an toàn và báo người lớn"
      ],
      "correctIndex": 3,
      "explanation": "Quà tặng có thể được dùng để dụ dỗ.",
      "difficulty": "application"
    },
    {
      "id": "S-bullying-24",
      "topic": "bullying",
      "question": "Tình huống: Người khác ép em ôm dù em không muốn. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Nói không nếu an toàn và tìm người hỗ trợ",
        "Tự trách vì khó chịu",
        "Chấp nhận vì phải lịch sự",
        "Bỏ qua nguy cơ và không thông báo cho ai"
      ],
      "correctIndex": 0,
      "explanation": "Em có quyền đặt giới hạn với cơ thể mình.",
      "difficulty": "application"
    },
    {
      "id": "S-bullying-25",
      "topic": "bullying",
      "question": "Tình huống: Người lớn đầu tiên không tin khi em kể bị xâm hại. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Tiếp tục tìm người lớn đáng tin khác hoặc gọi 111",
        "Ngừng tìm hỗ trợ mãi mãi",
        "Tự đối chất với người gây hại",
        "Bỏ qua nguy cơ và không thông báo cho ai"
      ],
      "correctIndex": 0,
      "explanation": "Em vẫn có quyền được lắng nghe và bảo vệ.",
      "difficulty": "application"
    },
    {
      "id": "S-drugs-01",
      "topic": "drugs",
      "question": "Tình huống: Bạn rủ thử chất lạ để vui. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Từ chối và rời khỏi tình huống",
        "Thử một lần",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Nhờ bạn thử trước"
      ],
      "correctIndex": 0,
      "explanation": "Chất không rõ nguồn gốc có thể gây ngộ độc hoặc lệ thuộc.",
      "difficulty": "application"
    },
    {
      "id": "S-drugs-02",
      "topic": "drugs",
      "question": "Tình huống: Người lạ mời viên kẹo không rõ nguồn. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Không nhận và báo người lớn khi nghi ngờ",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Chia cho bạn khác",
        "Ăn thử"
      ],
      "correctIndex": 0,
      "explanation": "Không thể xác định độ an toàn chỉ qua hình dáng.",
      "difficulty": "application"
    },
    {
      "id": "S-drugs-03",
      "topic": "drugs",
      "question": "Tình huống: Bạn rủ hút thuốc lá điện tử. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Từ chối và tránh nơi sử dụng",
        "Dùng chung thiết bị",
        "Thử vì có mùi thơm",
        "Bỏ qua nguy cơ và không thông báo cho ai"
      ],
      "correctIndex": 0,
      "explanation": "Thuốc lá điện tử có thể chứa nicotine và chất gây hại.",
      "difficulty": "application"
    },
    {
      "id": "S-drugs-04",
      "topic": "drugs",
      "question": "Tình huống: Thấy gói bột lạ trong sân trường. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Không chạm, báo giáo viên",
        "Ngửi thử",
        "Mang về nhà"
      ],
      "correctIndex": 1,
      "explanation": "Chất lạ có thể gây nguy hiểm khi tiếp xúc.",
      "difficulty": "application"
    },
    {
      "id": "S-drugs-05",
      "topic": "drugs",
      "question": "Tình huống: Bạn nói ma túy chỉ nguy hiểm khi dùng nhiều. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Không tin lời đó và tìm thông tin đáng tin",
        "Khuyên người khác thử",
        "Thử ít để kiểm chứng",
        "Bỏ qua nguy cơ và không thông báo cho ai"
      ],
      "correctIndex": 0,
      "explanation": "Ngộ độc và tác hại có thể xảy ra ngay cả lần đầu.",
      "difficulty": "application"
    },
    {
      "id": "S-drugs-06",
      "topic": "drugs",
      "question": "Tình huống: Bị ép thử chất lạ để gia nhập nhóm. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Ép bạn khác thử thay",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Từ chối, rời đi và báo người lớn",
        "Thử để giữ tình bạn"
      ],
      "correctIndex": 2,
      "explanation": "Tình bạn không đòi hỏi hành vi gây hại.",
      "difficulty": "application"
    },
    {
      "id": "S-drugs-07",
      "topic": "drugs",
      "question": "Tình huống: Có người nhờ chuyển gói đồ bí mật không rõ nội dung. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Mở gói để nếm thử",
        "Từ chối và báo người lớn khi nghi ngờ",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Nhận chuyển vì có tiền"
      ],
      "correctIndex": 1,
      "explanation": "Gói đồ không rõ nguồn có thể chứa chất nguy hiểm.",
      "difficulty": "application"
    },
    {
      "id": "S-drugs-08",
      "topic": "drugs",
      "question": "Tình huống: Thấy quảng cáo chất kích thích giúp học giỏi. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Mua dùng trước kỳ thi",
        "Không tin quảng cáo, hỏi người lớn hoặc nhân viên y tế",
        "Chia sẻ quảng cáo như lời khuyên",
        "Bỏ qua nguy cơ và không thông báo cho ai"
      ],
      "correctIndex": 1,
      "explanation": "Chất kích thích không rõ nguồn có thể gây hại sức khỏe.",
      "difficulty": "application"
    },
    {
      "id": "S-drugs-09",
      "topic": "drugs",
      "question": "Tình huống: Bạn nghi bị ngộ độc sau khi dùng chất lạ. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Gọi 115, báo người lớn và làm theo hướng dẫn y tế",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Để bạn ngủ một mình",
        "Ép bạn nôn"
      ],
      "correctIndex": 0,
      "explanation": "Ngộ độc cần hỗ trợ y tế kịp thời.",
      "difficulty": "application"
    },
    {
      "id": "S-drugs-10",
      "topic": "drugs",
      "question": "Tình huống: Bạn bất tỉnh sau khi dùng chất lạ. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Gọi 115, kiểm tra nhịp thở và làm theo điều phối viên",
        "Bỏ đi vì sợ liên lụy",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Cho uống nước"
      ],
      "correctIndex": 0,
      "explanation": "Người bất tỉnh cần được cấp cứu ngay.",
      "difficulty": "application"
    },
    {
      "id": "S-drugs-11",
      "topic": "drugs",
      "question": "Tình huống: Có người mời đồ uống đã mở nắp ở nơi lạ. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Uống vì miễn phí",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Đưa cho bạn uống thử",
        "Từ chối nếu không rõ nguồn gốc"
      ],
      "correctIndex": 3,
      "explanation": "Đồ uống không rõ nguồn có thể bị pha chất có hại.",
      "difficulty": "application"
    },
    {
      "id": "S-drugs-12",
      "topic": "drugs",
      "question": "Tình huống: Bạn rủ mua chất lạ qua mạng. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Từ chối và báo người lớn",
        "Đặt mua thử",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Gửi địa chỉ nhà cho người bán"
      ],
      "correctIndex": 0,
      "explanation": "Giao dịch chất lạ có thể gây nguy hiểm và bị lợi dụng.",
      "difficulty": "application"
    },
    {
      "id": "S-drugs-13",
      "topic": "drugs",
      "question": "Tình huống: Bị căng thẳng vì học tập. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Nghỉ ngơi, vận động và chia sẻ với người đáng tin",
        "Dùng chất lạ để quên lo",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Tự dùng thuốc không có hướng dẫn"
      ],
      "correctIndex": 0,
      "explanation": "Cách ứng phó lành mạnh giúp giảm nguy cơ sử dụng chất có hại.",
      "difficulty": "application"
    },
    {
      "id": "S-drugs-14",
      "topic": "drugs",
      "question": "Tình huống: Bạn đang gặp vấn đề sử dụng chất gây nghiện. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Che giấu mọi nguy cơ",
        "Khuyến khích bạn tìm hỗ trợ từ gia đình và y tế",
        "Chế giễu bạn"
      ],
      "correctIndex": 2,
      "explanation": "Hỗ trợ không kỳ thị giúp người gặp khó khăn tiếp cận điều trị.",
      "difficulty": "application"
    },
    {
      "id": "S-drugs-15",
      "topic": "drugs",
      "question": "Tình huống: Người bán nói sản phẩm có nguồn gốc tự nhiên nên an toàn. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Dùng liều lớn hơn",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Tin rằng tự nhiên luôn vô hại",
        "Không dùng khi chưa rõ thành phần và hướng dẫn"
      ],
      "correctIndex": 3,
      "explanation": "Nguồn gốc tự nhiên không bảo đảm an toàn.",
      "difficulty": "application"
    },
    {
      "id": "S-drugs-16",
      "topic": "drugs",
      "question": "Tình huống: Có người mời dùng thuốc không phải của em. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Dùng theo lời bạn",
        "Từ chối và hỏi người lớn hoặc nhân viên y tế",
        "Chia thuốc cho cả nhóm",
        "Bỏ qua nguy cơ và không thông báo cho ai"
      ],
      "correctIndex": 1,
      "explanation": "Thuốc phải được sử dụng phù hợp với chỉ định và tình trạng sức khỏe.",
      "difficulty": "application"
    },
    {
      "id": "S-drugs-17",
      "topic": "drugs",
      "question": "Tình huống: Thấy kim tiêm đã qua sử dụng. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Dùng làm đồ chơi",
        "Nhặt bằng tay trần",
        "Tránh chạm và báo người có trách nhiệm",
        "Bỏ qua nguy cơ và không thông báo cho ai"
      ],
      "correctIndex": 2,
      "explanation": "Vật sắc nhọn đã qua sử dụng có thể gây thương tích và lây nhiễm.",
      "difficulty": "application"
    },
    {
      "id": "S-drugs-18",
      "topic": "drugs",
      "question": "Tình huống: Nhóm bạn thách uống nhiều nước tăng lực. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Uống liên tục để thắng",
        "Từ chối thử thách và chọn đồ uống phù hợp",
        "Pha thêm chất kích thích",
        "Bỏ qua nguy cơ và không thông báo cho ai"
      ],
      "correctIndex": 1,
      "explanation": "Quá nhiều caffeine có thể gây tác hại sức khỏe.",
      "difficulty": "application"
    },
    {
      "id": "S-drugs-19",
      "topic": "drugs",
      "question": "Tình huống: Người lạ hứa trả tiền nếu em giữ hộ chất lạ. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Từ chối, tránh xa và báo người lớn",
        "Giấu trong cặp bạn",
        "Nhận giữ vì muốn có tiền"
      ],
      "correctIndex": 1,
      "explanation": "Không nên tham gia việc cất giữ chất không rõ nguồn.",
      "difficulty": "application"
    },
    {
      "id": "S-drugs-20",
      "topic": "drugs",
      "question": "Tình huống: Bạn muốn tìm kiến thức phòng chống ma túy. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Tin mọi video trên mạng",
        "Tự thử để hiểu tác dụng",
        "Hỏi giáo viên, nhân viên y tế hoặc nguồn giáo dục chính thống",
        "Bỏ qua nguy cơ và không thông báo cho ai"
      ],
      "correctIndex": 2,
      "explanation": "Thông tin đáng tin cậy giúp nhận biết và phòng ngừa rủi ro.",
      "difficulty": "application"
    },
    {
      "id": "S-drugs-21",
      "topic": "drugs",
      "question": "Tình huống: Bạn rủ dùng chất lạ rồi nói không ai biết. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Giúp bạn che giấu",
        "Thử vì có thể giữ bí mật",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Từ chối và tìm người hỗ trợ"
      ],
      "correctIndex": 3,
      "explanation": "Giữ bí mật không làm mất nguy cơ sức khỏe.",
      "difficulty": "application"
    },
    {
      "id": "S-drugs-22",
      "topic": "drugs",
      "question": "Tình huống: Em lỡ nhận một món đồ nghi chứa chất nguy hiểm. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Không dùng, không mở và báo người lớn ngay",
        "Nếm thử để nhận biết",
        "Chuyển cho bạn khác"
      ],
      "correctIndex": 1,
      "explanation": "Người có trách nhiệm có thể xử lý an toàn.",
      "difficulty": "application"
    },
    {
      "id": "S-drugs-23",
      "topic": "drugs",
      "question": "Tình huống: Bạn bị chóng mặt và khó thở sau khi hút chất lạ. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Bảo chạy bộ cho tỉnh",
        "Gọi 115 và báo người lớn",
        "Cho hút thêm",
        "Bỏ qua nguy cơ và không thông báo cho ai"
      ],
      "correctIndex": 1,
      "explanation": "Khó thở là dấu hiệu cần cấp cứu.",
      "difficulty": "application"
    },
    {
      "id": "S-drugs-24",
      "topic": "drugs",
      "question": "Tình huống: Thấy lời rủ rê sử dụng chất lạ trong nhóm chat. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Hẹn gặp người rủ",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Không tham gia, lưu thông tin nếu an toàn và báo người lớn",
        "Mời thêm bạn vào nhóm"
      ],
      "correctIndex": 2,
      "explanation": "Báo sớm giúp ngăn nguy cơ bị dụ dỗ.",
      "difficulty": "application"
    },
    {
      "id": "S-drugs-25",
      "topic": "drugs",
      "question": "Tình huống: Bạn muốn từ chối lời mời dùng chất gây nghiện. Nếu gặp việc này trong thực tế, em sẽ lựa chọn cách xử lý nào?",
      "options": [
        "Ở lại để bị thuyết phục tiếp",
        "Bỏ qua nguy cơ và không thông báo cho ai",
        "Nói rõ không, rời đi và tìm người hỗ trợ",
        "Đồng ý vì ngại"
      ],
      "correctIndex": 2,
      "explanation": "Kỹ năng từ chối và rời tình huống giúp bảo vệ bản thân.",
      "difficulty": "application"
    }
  ]
};

function createEndyTest({topic = "all", type = "questions", count = 10} = {}) {
  if (!["questions", "scenarios", "mixed"].includes(type)) throw new Error("Invalid type");
  const pool = (type === "mixed" ? [...ENDY_BANK.questions, ...ENDY_BANK.scenarios] : ENDY_BANK[type]).filter(q => topic === "all" || q.topic === topic);
  for(let i=pool.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [pool[i],pool[j]]=[pool[j],pool[i]]; }
  return pool.slice(0, Math.max(0, Math.floor(count)));
}
function checkEndyAnswer(question, selectedIndex) {
  return {correct: selectedIndex === question.correctIndex, correctIndex: question.correctIndex, explanation: question.explanation};
}
if(typeof module !== "undefined" && module.exports) module.exports = {ENDY_BANK, createEndyTest, checkEndyAnswer};
if(typeof window !== "undefined") Object.assign(window,{ENDY_BANK,createEndyTest,checkEndyAnswer});
