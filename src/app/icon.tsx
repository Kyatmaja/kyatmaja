import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';
export const size = {
  width: 192,
  height: 192,
};
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'transparent',
        }}
      >
        {/* Lingkaran dasar krem */}
        <div
          style={{
            width: 184,
            height: 184,
            borderRadius: '9999px',
            backgroundColor: '#F8F7F4',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
          }}
        >
          {/* Cincin luar tembaga */}
          <div
            style={{
              width: 156,
              height: 156,
              borderRadius: '9999px',
              border: '4.5px solid #B48454',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
            }}
          >
            {/* Titik aksen atas */}
            <div
              style={{
                position: 'absolute',
                top: -5,
                width: 8,
                height: 8,
                borderRadius: '9999px',
                backgroundColor: '#B48454',
              }}
            />

            {/* Titik aksen bawah */}
            <div
              style={{
                position: 'absolute',
                bottom: -5,
                width: 8,
                height: 8,
                borderRadius: '9999px',
                backgroundColor: '#B48454',
              }}
            />

            {/* Cincin dalam tembaga */}
            <div
              style={{
                width: 142,
                height: 142,
                borderRadius: '9999px',
                border: '2px solid #B48454',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {/* Monogram KL */}
              <div
                style={{
                  color: '#B48454',
                  fontSize: 64,
                  fontWeight: 700,
                  fontFamily: 'Georgia, "Times New Roman", serif',
                  letterSpacing: '-0.04em',
                  lineHeight: 1,
                }}
              >
                KL
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}