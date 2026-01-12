const minMeetingRooms = require('./meeting-rooms-ii');

describe('Meeting Rooms II', () => {
  test('finds minimum rooms for overlapping meetings', () => {
    expect(minMeetingRooms([[0, 30], [5, 10], [15, 20]])).toBe(2);
  });

  test('finds minimum rooms for non-overlapping meetings', () => {
    expect(minMeetingRooms([[7, 10], [2, 4]])).toBe(1);
  });

  test('handles single meeting', () => {
    expect(minMeetingRooms([[1, 5]])).toBe(1);
  });

  test('handles many overlapping meetings', () => {
    expect(minMeetingRooms([[1, 5], [2, 6], [3, 7], [4, 8]])).toBe(4);
  });
});
