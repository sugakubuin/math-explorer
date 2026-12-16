import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DFTPropertiesSection() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                フーリエ変換の推移則、畳み込み定理、パーセバルの等式には、DFT でもそれぞれ対応する性質があります。違いは、添字が <InlineMath math="N" /> を法として回ること、すなわち列を円周上に並べて考える点です。そのため、シフトや畳み込みは「循環的」になります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">シフト則と循環畳み込み</h2>

            <p className="leading-relaxed">
                以下、添字はすべて <InlineMath math="N" /> を法として読みます（<InlineMath math="x_{n+N} = x_n" />、<InlineMath math="X_{k+N} = X_k" />）。<InlineMath math="x" /> の DFT を <InlineMath math="X" /> と書きます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (DFT の基本性質)">
                <p>整数 <InlineMath math="m" />、<InlineMath math="l" /> について次が成り立つ。</p>
                <p>(1) 循環シフト：<InlineMath math="y_n = x_{n-m}" /> ならば <InlineMath math="Y_k = \omega_N^{mk}X_k" /> である。</p>
                <p>(2) 変調：<InlineMath math="y_n = \omega_N^{-ln}x_n" /> ならば <InlineMath math="Y_k = X_{k-l}" /> である。</p>
                <p>(3) 共役対称性：<InlineMath math="x" /> が実数列ならば <InlineMath math="X_{N-k} = \overline{X_k}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="n" /> が <InlineMath math="0, \ldots, N-1" /> を動くとき、<InlineMath math="j = n - m" /> は <InlineMath math="N" /> を法とする剰余類を一巡する。<InlineMath math="x_j\omega_N^{(j+m)k}" /> は <InlineMath math="j" /> について周期 <InlineMath math="N" /> なので</p>
                <BlockMath math="\begin{aligned} Y_k &= \sum_{n=0}^{N-1}x_{n-m}\omega_N^{nk} \\ &= \sum_{j=0}^{N-1}x_j\omega_N^{(j+m)k} = \omega_N^{mk}X_k \end{aligned}" />
                <p>である。</p>
                <p>(2) <InlineMath math="\displaystyle Y_k = \sum_nx_n\omega_N^{n(k-l)} = X_{k-l}" /> である。</p>
                <p>(3) <InlineMath math="\omega_N^{nN} = 1" />、<InlineMath math="\omega_N^{-1} = \overline{\omega_N}" /> と <InlineMath math="x_n = \overline{x_n}" /> から</p>
                <BlockMath math="X_{N-k} = \sum_nx_n\omega_N^{-nk} = \overline{\sum_nx_n\omega_N^{nk}} = \overline{X_k}" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                §5.1 で計算した列で、これらの性質を確かめます。
            </p>

            <ContentBox type="example" title="Example 5.2-1 (共役対称性と循環シフト)">
                <p><InlineMath math="x = (1, 2, 3, 4)" /> の DFT は <InlineMath math="X = (10, -2 + 2i, -2, -2 - 2i)" /> である（Example 5.1-5）。実数列なので <InlineMath math="X_3 = \overline{X_1}" /> となっている。</p>
                <p>1つ循環シフトした列 <InlineMath math="y = (4, 1, 2, 3)" />（<InlineMath math="y_n = x_{n-1}" />）の DFT は、<InlineMath math="\omega_4^k = (-i)^k" /> を掛けて</p>
                <BlockMath math="\begin{aligned} Y &= \big(10,\ (-i)(-2 + 2i),\ (-1)(-2),\ i(-2 - 2i)\big) \\ &= (10, 2 + 2i, 2, 2 - 2i) \end{aligned}" />
                <p>である。直接計算でも <InlineMath math="Y_1 = 4 - i - 2 + 3i = 2 + 2i" /> となる。絶対値 <InlineMath math="|Y_k| = |X_k|" /> はシフトで変わらない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                円周上に並べた列の畳み込みを定義します。添字が <InlineMath math="N" /> を法として回るので、端からはみ出した部分は反対側の端に戻ってきます。
            </p>

            <ContentBox type="definition" title="Definition 5.2-1 (循環畳み込み)">
                <p>長さ <InlineMath math="N" /> の列 <InlineMath math="x" />、<InlineMath math="h" /> に対して</p>
                <BlockMath math="(x \circledast h)_n = \sum_{m=0}^{N-1}x_m\,h_{(n-m) \bmod N} \qquad (n = 0, \ldots, N-1)" />
                <p>で定まる列 <InlineMath math="x \circledast h" /> を <InlineMath math="x" /> と <InlineMath math="h" /> の<b>循環畳み込み（circular convolution）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-2 (循環畳み込みの直接計算)">
                <p><InlineMath math="N = 4" />、<InlineMath math="x = (1, 1, 0, 0)" />、<InlineMath math="h = (1, 0, 0, 1)" /> とする。<InlineMath math="x_0 = x_1 = 1" /> の項だけが残るので <InlineMath math="(x \circledast h)_n = h_n + h_{n-1}" /> であり、</p>
                <BlockMath math="\begin{aligned} (x \circledast h)_0 &= h_0 + h_3 = 2 \\ (x \circledast h)_1 &= h_1 + h_0 = 1 \\ (x \circledast h)_2 &= h_2 + h_1 = 0 \\ (x \circledast h)_3 &= h_3 + h_2 = 1 \end{aligned}" />
                <p>である。よって <InlineMath math="x \circledast h = (2, 1, 0, 1)" /> である。<InlineMath math="n = 0" /> で <InlineMath math="h_{-1} = h_3" /> が使われていることが「循環」の意味である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                畳み込み定理（Theorem 3.3-1）の離散版が成り立ちます。DFT の世界では、循環畳み込みが成分ごとの積に変わります。
            </p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (循環畳み込み定理)">
                <p>長さ <InlineMath math="N" /> の列 <InlineMath math="x" />、<InlineMath math="h" /> の DFT をそれぞれ <InlineMath math="X" />、<InlineMath math="H" /> とすると、<InlineMath math="x \circledast h" /> の DFT は <InlineMath math="(X_kH_k)_{k=0}^{N-1}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>定義を代入して和の順序を交換し、<InlineMath math="\omega_N^{nk} = \omega_N^{mk}\omega_N^{(n-m)k}" /> と分けると</p>
                <BlockMath math="\sum_{n}(x \circledast h)_n\omega_N^{nk} = \sum_mx_m\omega_N^{mk}\sum_nh_{n-m}\omega_N^{(n-m)k}" />
                <p>である。内側の和で <InlineMath math="j = n - m" /> とおくと、Proposition 5.2-1 (1) の証明と同じく <InlineMath math="j" /> は <InlineMath math="N" /> を法とする剰余類を一巡するので、内側の和は <InlineMath math="\displaystyle \sum_jh_j\omega_N^{jk} = H_k" /> に等しい。よって全体は <InlineMath math="X_kH_k" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                Example 5.2-2 の結果を、定理を使って検算します。
            </p>

            <ContentBox type="example" title="Example 5.2-3 (循環畳み込み定理の確認)">
                <p><InlineMath math="x = (1, 1, 0, 0)" /> の DFT は <InlineMath math="X_k = 1 + (-i)^k" /> より <InlineMath math="X = (2, 1 - i, 0, 1 + i)" /> である。<InlineMath math="h = (1, 0, 0, 1)" /> の DFT は <InlineMath math="H_k = 1 + \omega_4^{3k} = 1 + i^k" /> より <InlineMath math="H = (2, 1 + i, 0, 1 - i)" /> である。成分ごとの積は</p>
                <BlockMath math="\begin{aligned} (X_kH_k) &= \big(4,\ (1 - i)(1 + i),\ 0,\ (1 + i)(1 - i)\big) \\ &= (4, 2, 0, 2) \end{aligned}" />
                <p>である。一方 <InlineMath math="(2, 1, 0, 1)" /> の DFT は <InlineMath math="(4,\ 2 - i + i,\ 2 - 1 - 1,\ 2 + i - i) = (4, 2, 0, 2)" /> であり、一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">パーセバルの等式</h2>

            <p className="leading-relaxed">
                <InlineMath math="N^{-1/2}W_N" /> がユニタリ行列であること（Theorem 5.1-1）は、DFT がエネルギーを（定数倍を除いて）保存することを意味します。
            </p>

            <ContentBox type="theorem" title="Theorem 5.2-2 (DFT のパーセバルの等式)">
                <p>長さ <InlineMath math="N" /> の列 <InlineMath math="x" />、<InlineMath math="y" /> の DFT を <InlineMath math="X" />、<InlineMath math="Y" /> とすると</p>
                <BlockMath math="\sum_{n=0}^{N-1}x_n\overline{y_n} = \frac{1}{N}\sum_{k=0}^{N-1}X_k\overline{Y_k}" />
                <p>である。特に <InlineMath math="\displaystyle \sum_n|x_n|^2 = \frac{1}{N}\sum_k|X_k|^2" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathbb{C}^N" /> の標準内積を <InlineMath math="\displaystyle \langle u, v\rangle = \sum_nu_n\overline{v_n} = v^*u" /> と書く。<InlineMath math="X = W_Nx" />、<InlineMath math="Y = W_Ny" /> と Theorem 5.1-1 から</p>
                <BlockMath math="\langle X, Y\rangle = y^*W_N^*W_Nx = N\,y^*x = N\langle x, y\rangle" />
                <p>である。<InlineMath math="y = x" /> とすれば後半を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                具体的な列で両辺を計算してみます。
            </p>

            <ContentBox type="example" title="Example 5.2-4 (パーセバルの等式の確認)">
                <p><InlineMath math="x = (1, 1, 0, 0)" /> では左辺は <InlineMath math="1 + 1 = 2" /> である。<InlineMath math="X = (2, 1 - i, 0, 1 + i)" /> なので右辺は <InlineMath math="\frac{1}{4}(4 + 2 + 0 + 2) = 2" /> であり、一致する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-5 (エネルギーの集中)">
                <p><InlineMath math="x = (1, 0, -1, 0)" /> とすると <InlineMath math="X_k = 1 - (-1)^k" /> より <InlineMath math="X = (0, 2, 0, 2)" /> である。両辺はともに <InlineMath math="2 = \frac{1}{4}(4 + 4)" /> である。<InlineMath math="x_n = \cos(2\pi n/4)" /> は周波数 1 の余弦波の標本なので、エネルギーは <InlineMath math="k = 1" /> と <InlineMath math="k = 3" />（<InlineMath math="k = -1" /> と同じ）に集中する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 5.2-5 のように、<InlineMath math="|X_k|^2" /> の分布を見ると、信号がどの周波数の成分から成るかが分かります。
            </p>

            <ContentBox type="remark" title="パワースペクトルと実数列の対称性">
                <p><InlineMath math="|X_k|^2" /> を <InlineMath math="k" /> の関数とみたものを<b>パワースペクトル</b>といい、信号のエネルギーが周波数ごとにどう分配されているかを表します。実数列では <InlineMath math="X_{N-k} = \overline{X_k}" />（Proposition 5.2-1 (3)）なので <InlineMath math="|X_{N-k}| = |X_k|" /> であり、<InlineMath math="k" /> と <InlineMath math="N - k" />（すなわち <InlineMath math="-k" />）の成分は対になります。したがって実数列の情報は <InlineMath math="0 \le k \le N/2" /> の成分だけで決まり、実用上は半分の計算と記憶で済みます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「DFTの性質」を学びました。大切な点を次に整理します。続く §5.3 では「高速フーリエ変換（FFT）のアルゴリズム」に進みます。
            </p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>循環シフトは DFT に位相因子 <InlineMath math="\omega_N^{mk}" /> を掛け、変調は添字をずらす。実数列では <InlineMath math="X_{N-k} = \overline{X_k}" /> である。</li>
                    <li>循環畳み込み <InlineMath math="\displaystyle (x \circledast h)_n = \sum_mx_mh_{n-m}" /> の DFT は成分ごとの積 <InlineMath math="X_kH_k" /> である。</li>
                    <li>パーセバルの等式 <InlineMath math="\sum|x_n|^2 = \frac{1}{N}\sum|X_k|^2" /> が成り立つ。</li>
                    <li>パワースペクトル <InlineMath math="|X_k|^2" /> は周波数ごとのエネルギーを表す。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
