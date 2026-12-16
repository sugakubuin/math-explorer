import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_3_1 } from '../figures/Figures';

export default function FFTAlgorithmSection() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                DFT を定義どおりに計算すると、<InlineMath math="N" /> 個の <InlineMath math="X_k" /> のそれぞれに <InlineMath math="N" /> 回の乗算が必要で、合計 <InlineMath math="N^2" /> 回程度の演算になります。高速フーリエ変換（FFT）は、DFT を半分の長さの DFT に分解することを繰り返し、演算回数を <InlineMath math="N\log_2N" /> 程度に減らすアルゴリズムです。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">Cooley-Tukey アルゴリズム</h2>

            <p className="leading-relaxed">
                FFT の出発点は、偶数番目と奇数番目の項に分けると、それぞれが長さ半分の DFT になるという観察です。
            </p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (Cooley-Tukey 分解)">
                <p><InlineMath math="N = 2M" /> とし、長さ <InlineMath math="N" /> の列 <InlineMath math="x" /> の偶数番目と奇数番目の項からなる長さ <InlineMath math="M" /> の列の DFT を</p>
                <BlockMath math="E_k = \sum_{r=0}^{M-1}x_{2r}\,\omega_M^{rk}, \qquad O_k = \sum_{r=0}^{M-1}x_{2r+1}\,\omega_M^{rk}" />
                <p>とおく。このとき <InlineMath math="0 \le k \le M-1" /> について次が成り立つ。</p>
                <BlockMath math="X_k = E_k + \omega_N^kO_k, \qquad X_{k+M} = E_k - \omega_N^kO_k" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\omega_N^2 = e^{-2\pi i/M} = \omega_M" /> である。<InlineMath math="X_k" /> の和を <InlineMath math="n = 2r" /> と <InlineMath math="n = 2r + 1" /> に分けると</p>
                <BlockMath math="\begin{aligned} X_k &= \sum_{r=0}^{M-1}x_{2r}\,\omega_N^{2rk} + \sum_{r=0}^{M-1}x_{2r+1}\,\omega_N^{(2r+1)k} \\ &= E_k + \omega_N^kO_k \end{aligned}" />
                <p>となる。この式は任意の整数 <InlineMath math="k" /> で成り立ち、<InlineMath math="E_k" />、<InlineMath math="O_k" /> は <InlineMath math="k" /> について周期 <InlineMath math="M" /> を持つ。<InlineMath math="\omega_N^M = e^{-\pi i} = -1" /> なので、<InlineMath math="k" /> を <InlineMath math="k + M" /> に替えると <InlineMath math="X_{k+M} = E_k - \omega_N^kO_k" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                §5.1 で直接計算した列で、分解の手順を確かめます。
            </p>

            <ContentBox type="example" title="Example 5.3-1 (分解による DFT の計算)">
                <p><InlineMath math="x = (1, 2, 3, 4)" />、<InlineMath math="N = 4" />、<InlineMath math="M = 2" /> とする。<InlineMath math="\omega_2 = -1" /> なので、偶数列 <InlineMath math="(1, 3)" /> の DFT は <InlineMath math="E = (4, -2)" />、奇数列 <InlineMath math="(2, 4)" /> の DFT は <InlineMath math="O = (6, -2)" /> である。<InlineMath math="\omega_4^0 = 1" />、<InlineMath math="\omega_4^1 = -i" /> を使うと</p>
                <BlockMath math="\begin{aligned} X_0 &= 4 + 6 = 10 \\ X_1 &= -2 + (-i)(-2) = -2 + 2i \\ X_2 &= 4 - 6 = -2 \\ X_3 &= -2 - (-i)(-2) = -2 - 2i \end{aligned}" />
                <p>となり、Example 5.1-5 の結果と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 5.3-1 の2つの式は、同じ2つの値 <InlineMath math="E_k" /> と <InlineMath math="\omega_N^kO_k" /> の和と差です。この基本操作と、分解を繰り返したときの入力の並び方に名前を付けます。
            </p>

            <ContentBox type="definition" title="Definition 5.3-1 (バタフライ演算とビット反転順序)">
                <p>(1) 2つの複素数 <InlineMath math="a" />、<InlineMath math="b" /> と回転因子 <InlineMath math="w" /> から <InlineMath math="(a + wb,\ a - wb)" /> を作る操作を<b>バタフライ演算（butterfly operation）</b>という。1回のバタフライ演算は、1回の複素乗算と2回の複素加算からなる。</p>
                <p>(2) <InlineMath math="N = 2^m" /> とする。<InlineMath math="0 \le n < N" /> を <InlineMath math="m" /> 桁の2進数 <InlineMath math="(b_{m-1}\cdots b_1b_0)_2" /> で表し、桁を逆順にした数 <InlineMath math="(b_0b_1\cdots b_{m-1})_2" /> を <InlineMath math="n" /> の<b>ビット反転（bit reversal）</b>という。<InlineMath math="0, 1, \ldots, N-1" /> のビット反転を順に並べたものを<b>ビット反転順序</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-2 (8点のビット反転順序)">
                <p><InlineMath math="N = 8" /> とする。偶奇の分割を繰り返すと、入力の添字は</p>
                <BlockMath math="\begin{aligned} &(0,1,2,3,4,5,6,7) \\ &\to (0,2,4,6 \mid 1,3,5,7) \\ &\to (0,4 \mid 2,6 \mid 1,5 \mid 3,7) \end{aligned}" />
                <p>と並び替えられる。最終的な順序 <InlineMath math="0, 4, 2, 6, 1, 5, 3, 7" /> は、<InlineMath math="0, 1, \ldots, 7" /> を3桁の2進数で書いて桁を反転したもの（たとえば <InlineMath math="1 = (001)_2 \mapsto (100)_2 = 4" />、<InlineMath math="3 = (011)_2 \mapsto (110)_2 = 6" />）に一致する。1回の分割で最下位の桁による振り分けが行われるためである。</p>
            </ContentBox>

            <Figure label="Figure 5.3-1" caption={<>8点のビット反転順序。偶奇の分割を2回繰り返すと、<InlineMath math="0,4,2,6,1,5,3,7" /> の順序になる。</>}>
                <Fig5_3_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">計算量と逆変換</h2>

            <p className="leading-relaxed">
                分解を長さ 1 まで繰り返したときの演算回数を数えます。長さ 1 の DFT は何もしなくてよい（<InlineMath math="X_0 = x_0" />）ことに注意します。
            </p>

            <ContentBox type="theorem" title="Theorem 5.3-2 (FFT の計算量)">
                <p><InlineMath math="N = 2^m" /> のとき、Theorem 5.3-1 の分解を再帰的に使う FFT の複素乗算の回数 <InlineMath math="M(N)" /> と複素加算の回数 <InlineMath math="A(N)" /> は</p>
                <BlockMath math="M(N) = \frac{N}{2}\log_2N, \qquad A(N) = N\log_2N" />
                <p>である（回転因子 <InlineMath math="\omega_N^k" /> はあらかじめ計算しておき、<InlineMath math="\omega_N^0 = 1" /> との積も1回と数える）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>長さ <InlineMath math="N" /> の DFT は、長さ <InlineMath math="N/2" /> の DFT を2回行い、<InlineMath math="N/2" /> 回のバタフライ演算で組み立てる。よって</p>
                <BlockMath math="M(N) = 2M(N/2) + \frac{N}{2}, \qquad A(N) = 2A(N/2) + N" />
                <p>であり、<InlineMath math="M(1) = A(1) = 0" /> である。<InlineMath math="M(2^m) = m2^{m-1}" /> を <InlineMath math="m" /> についての帰納法で示す。<InlineMath math="m = 0" /> では両辺 0 である。<InlineMath math="m" /> で成り立てば <InlineMath math="M(2^{m+1}) = 2\cdot m2^{m-1} + 2^m = (m + 1)2^m" /> である。同様に <InlineMath math="A(2^m) = m2^m" /> が示される。<InlineMath math="m = \log_2N" /> を代入すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この差が実際にどれほど大きいかを、典型的な長さで比べてみます。
            </p>

            <ContentBox type="example" title="Example 5.3-3 (計算量の比較)">
                <p>直接計算の乗算回数 <InlineMath math="N^2" /> と FFT の乗算回数 <InlineMath math="\frac{N}{2}\log_2N" /> を比べる。</p>
                <p>(1) <InlineMath math="N = 64" />：<InlineMath math="4096" /> 回と <InlineMath math="32 \times 6 = 192" /> 回で、約 21 倍の差である。</p>
                <p>(2) <InlineMath math="N = 1024" />：<InlineMath math="1048576" /> 回と <InlineMath math="512 \times 10 = 5120" /> 回で、約 205 倍の差である。</p>
                <p>(3) <InlineMath math="N = 2^{20} \approx 10^6" />：<InlineMath math="2^{40} \approx 1.1 \times 10^{12}" /> 回と <InlineMath math="2^{19} \times 20 \approx 1.05 \times 10^7" /> 回で、約 <InlineMath math="10^5" /> 倍の差である。1回の乗算に <InlineMath math="10^{-9}" /> 秒かかるとすると、直接計算は約 18 分、FFT は約 0.01 秒である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                逆 DFT のために別のプログラムを用意する必要はありません。複素共役を使うと、DFT のプログラムをそのまま使えます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.3-1 (逆 DFT の FFT による計算)">
                <p>列 <InlineMath math="X" /> の逆 DFT <InlineMath math="x" /> は、<InlineMath math="\overline{X} = (\overline{X_0}, \ldots, \overline{X_{N-1}})" /> の DFT を <InlineMath math="Z" /> とするとき、<InlineMath math="x_n = \overline{Z_n}/N" /> で与えられる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\overline{\omega_N^{nk}} = \omega_N^{-nk}" /> なので</p>
                <BlockMath math="\frac{1}{N}\overline{Z_n} = \frac{1}{N}\overline{\sum_k\overline{X_k}\,\omega_N^{nk}} = \frac{1}{N}\sum_kX_k\,\omega_N^{-nk} = x_n" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                Example 5.1-5 で求めた DFT から、この方法で元の列を復元してみます。
            </p>

            <ContentBox type="example" title="Example 5.3-4 (共役を使った逆変換)">
                <p><InlineMath math="X = (10, -2 + 2i, -2, -2 - 2i)" /> とする。<InlineMath math="\overline{X} = (10, -2 - 2i, -2, -2 + 2i)" /> の DFT を <InlineMath math="W_4" /> の各行で計算すると</p>
                <BlockMath math="\begin{aligned} Z_0 &= 10 - 2 - 2i - 2 - 2 + 2i = 4 \\ Z_1 &= 10 + (-2 - 2i)(-i) + 2 + (-2 + 2i)i = 8 \\ Z_2 &= 10 + 2 + 2i - 2 + 2 - 2i = 12 \\ Z_3 &= 10 + (-2 - 2i)i + 2 + (-2 + 2i)(-i) = 16 \end{aligned}" />
                <p>である（<InlineMath math="(-2 - 2i)(-i) = -2 + 2i" /> などを使った）。共役を取って 4 で割ると <InlineMath math="(1, 2, 3, 4)" /> が復元される。</p>
            </ContentBox>

            <p className="leading-relaxed">
                FFT は、数値計算の歴史の中でも特に影響の大きいアルゴリズムの1つです。
            </p>

            <ContentBox type="remark" title="FFT の歴史と変種">
                <p>FFT は 1965 年の Cooley と Tukey の論文によって広く知られるようになり、デジタル信号処理、画像処理、偏微分方程式の数値解法など、科学技術計算の基盤になりました（同様の考え方はガウスの未発表の研究にも見られます）。ここで扱った基数 2 の分解のほかに、4 つに分ける基数 4 の FFT、<InlineMath math="N" /> の任意の因数分解 <InlineMath math="N = N_1N_2" /> を使う混合基数の FFT、素数長の DFT を畳み込みに帰着させる方法などがあり、任意の長さで <InlineMath math="O(N\log N)" /> の計算が可能です。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「高速フーリエ変換（FFT）のアルゴリズム」について見てきました。最後に、要点をまとめておきます。次の §5.4 では「FFTの応用」を扱います。
            </p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="N" /> 点 DFT は、偶数番目と奇数番目の <InlineMath math="N/2" /> 点 DFT から <InlineMath math="X_k = E_k + \omega_N^kO_k" />、<InlineMath math="X_{k+N/2} = E_k - \omega_N^kO_k" /> で求まる。</li>
                    <li>組み立ての基本操作はバタフライ演算であり、入力はビット反転順序に並ぶ。</li>
                    <li><InlineMath math="N = 2^m" /> のとき、FFT の乗算回数は <InlineMath math="\frac{N}{2}\log_2N" />、加算回数は <InlineMath math="N\log_2N" /> である。</li>
                    <li>逆 DFT は、共役を取って DFT し、再び共役を取って <InlineMath math="N" /> で割れば求まる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
