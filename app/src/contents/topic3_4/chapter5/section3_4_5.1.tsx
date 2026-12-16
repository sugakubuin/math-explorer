import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_1_1 } from '../figures/Figures';

export default function DFTDefinitionSection() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                コンピュータが扱えるのは、有限個の数値だけです。実際の信号処理では、関数を等間隔に標本化した有限列に対してフーリエ解析を行います。この章では、長さ <InlineMath math="N" /> の数列に対するフーリエ変換である離散フーリエ変換（DFT）と、それを高速に計算するアルゴリズム（FFT）を学びます。積分が有限和に置き換わるので、すべての議論が線形代数の範囲で完結します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">DFT の定義</h2>

            <p className="leading-relaxed">
                フーリエ係数の積分 <InlineMath math="\frac{1}{2\pi}\int f(x)e^{-ikx}dx" /> を、<InlineMath math="N" /> 個の点での和に置き換えたものが DFT です。指数関数の役割は1の <InlineMath math="N" /> 乗根が担います。
            </p>

            <ContentBox type="definition" title="Definition 5.1-1 (離散フーリエ変換)">
                <p><InlineMath math="N \ge 1" /> とし、<InlineMath math="\omega_N = e^{-2\pi i/N}" /> とおく。複素数列 <InlineMath math="x = (x_0, x_1, \ldots, x_{N-1})" /> に対して</p>
                <BlockMath math="X_k = \sum_{n=0}^{N-1}x_n\,\omega_N^{nk} \qquad (k = 0, 1, \ldots, N-1)" />
                <p>で定まる列 <InlineMath math="X = (X_0, \ldots, X_{N-1})" /> を <InlineMath math="x" /> の<b>離散フーリエ変換（discrete Fourier transform, DFT）</b>という。<InlineMath math="\omega_N^N = 1" /> なので、<InlineMath math="X_k" /> の式はすべての整数 <InlineMath math="k" /> で意味を持ち、<InlineMath math="k" /> について周期 <InlineMath math="N" /> を持つ。添字 <InlineMath math="n" /> も <InlineMath math="N" /> を法として考え、<InlineMath math="x_{n+N} = x_n" /> と約束する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (デルタ列の DFT)">
                <p><InlineMath math="N = 4" />、<InlineMath math="x = (1, 0, 0, 0)" /> とすると、<InlineMath math="n = 0" /> の項だけが残り <InlineMath math="X_k = \omega_4^0 = 1" /> である。よって <InlineMath math="X = (1, 1, 1, 1)" /> である。1点に集中した列は、すべての周波数を均等に含む（§4.2 の <InlineMath math="\hat{\delta} = 1" /> に対応する）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-2 (1つずらしたデルタ列の DFT)">
                <p><InlineMath math="N = 4" /> では <InlineMath math="\omega_4 = e^{-\pi i/2} = -i" /> である。<InlineMath math="x = (0, 1, 0, 0)" /> とすると <InlineMath math="X_k = \omega_4^k = (-i)^k" /> なので</p>
                <BlockMath math="X = (1, -i, -1, i)" />
                <p>である。絶対値はすべて 1 で、位置のずれが位相の回転として現れる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                DFT の理論の基礎は、1の冪根の和についての次の簡単な事実です。フーリエ級数での直交関係（Proposition 1.1-1）の離散版にあたります。
            </p>

            <ContentBox type="lemma" title="Lemma 5.1-1 (1の冪根の直交関係)">
                <p>整数 <InlineMath math="k" /> に対して次が成り立つ。</p>
                <BlockMath math="\sum_{n=0}^{N-1}\omega_N^{nk} = \begin{cases} N & (k \text{ が } N \text{ の倍数}) \\ 0 & (\text{それ以外}) \end{cases}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="k" /> が <InlineMath math="N" /> の倍数なら、<InlineMath math="\omega_N^{nk} = 1" /> なので和は <InlineMath math="N" /> である。そうでなければ <InlineMath math="r = \omega_N^k \neq 1" /> であり、等比数列の和の公式と <InlineMath math="r^N = \omega_N^{Nk} = 1" /> から</p>
                <BlockMath math="\sum_{n=0}^{N-1}r^n = \frac{1 - r^N}{1 - r} = 0" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="N = 4" /> の場合に、和を具体的に書き出してみます。
            </p>

            <ContentBox type="example" title={<span>Example 5.1-3 (<InlineMath math="N = 4" /> での確認)</span>}>
                <p><InlineMath math="N = 4" />、<InlineMath math="\omega_4 = -i" /> とする。<InlineMath math="k = 1" /> では <InlineMath math="1 + (-i) + (-1) + i = 0" />、<InlineMath math="k = 2" /> では <InlineMath math="1 - 1 + 1 - 1 = 0" />、<InlineMath math="k = 4" /> では <InlineMath math="1 + 1 + 1 + 1 = 4" /> である。複素平面上で、<InlineMath math="k = 1" /> の4点は正方形の頂点、<InlineMath math="k = 2" /> の4点は <InlineMath math="\pm 1" /> を2回ずつ通り、いずれも重心が原点にある。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">逆 DFT と反転</h2>

            <p className="leading-relaxed">
                DFT は線形写像なので、行列で表せます。逆変換は、<InlineMath math="\omega_N" /> をその共役 <InlineMath math="\omega_N^{-1}" /> に替えて <InlineMath math="N" /> で割ったものです。
            </p>

            <ContentBox type="definition" title="Definition 5.1-2 (逆 DFT とフーリエ行列)">
                <p>列 <InlineMath math="X = (X_0, \ldots, X_{N-1})" /> に対して</p>
                <BlockMath math="x_n = \frac{1}{N}\sum_{k=0}^{N-1}X_k\,\omega_N^{-nk} \qquad (n = 0, \ldots, N-1)" />
                <p>で定まる列を <InlineMath math="X" /> の<b>逆離散フーリエ変換（inverse DFT, IDFT）</b>という。また、<InlineMath math="(n, k)" /> 成分が <InlineMath math="\omega_N^{nk}" />（<InlineMath math="0 \le n, k \le N-1" />）の <InlineMath math="N" /> 次正方行列 <InlineMath math="W_N" /> を<b>フーリエ行列（Fourier matrix）</b>という。列を縦ベクトルとみなすと、DFT は <InlineMath math="X = W_Nx" /> と書ける。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-4 (4次のフーリエ行列)">
                <p><InlineMath math="\omega_4 = -i" /> なので</p>
                <BlockMath math="W_4 = \begin{pmatrix} 1 & 1 & 1 & 1 \\ 1 & -i & -1 & i \\ 1 & -1 & 1 & -1 \\ 1 & i & -1 & -i \end{pmatrix}" />
                <p>である。定数列 <InlineMath math="x = (1, 1, 1, 1)" /> の DFT は、各行の和から <InlineMath math="X = (4, 0, 0, 0)" /> である。その逆 DFT は <InlineMath math="x_n = \frac{1}{4}\cdot 4\cdot\omega_4^0 = 1" /> となり、元の列に戻る。定数列は周波数 0 の成分だけを持つ。</p>
            </ContentBox>

            <Figure label="Figure 5.1-1" caption={<>4次のフーリエ行列。<InlineMath math="\omega_4=-i" /> の冪 <InlineMath math="\omega_4^0=1" />、<InlineMath math="\omega_4^1=-i" />、<InlineMath math="\omega_4^2=-1" />、<InlineMath math="\omega_4^3=i" /> は、単位円周を4等分する点である。</>}>
                <Fig5_1_1 />
            </Figure>

            <p className="leading-relaxed">
                逆 DFT が実際に DFT の逆写像になっていることを、行列の言葉で示します。
            </p>

            <ContentBox type="theorem" title="Theorem 5.1-1 (DFT の反転定理)">
                <p><InlineMath math="W_N^*" /> を <InlineMath math="W_N" /> の共役転置とすると、<InlineMath math="W_N^*W_N = W_NW_N^* = NI" /> である。したがって <InlineMath math="W_N" /> は正則で <InlineMath math="W_N^{-1} = \frac{1}{N}W_N^*" /> であり、逆 DFT は DFT の逆写像である。また <InlineMath math="N^{-1/2}W_N" /> はユニタリ行列である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\overline{\omega_N} = \omega_N^{-1}" /> なので、<InlineMath math="W_N^*" /> の <InlineMath math="(j, n)" /> 成分は <InlineMath math="\omega_N^{-nj}" /> である。Lemma 5.1-1 より、<InlineMath math="0 \le j, k \le N-1" /> について</p>
                <BlockMath math="\begin{aligned} (W_N^*W_N)_{jk} &= \sum_{n=0}^{N-1}\omega_N^{-nj}\omega_N^{nk} \\ &= \sum_{n=0}^{N-1}\omega_N^{n(k-j)} = N\delta_{jk} \end{aligned}" />
                <p>である（<InlineMath math="|k - j| < N" /> なので、<InlineMath math="k - j" /> が <InlineMath math="N" /> の倍数になるのは <InlineMath math="j = k" /> のときだけ）。<InlineMath math="W_N" /> は対称行列なので、<InlineMath math="W_NW_N^* = \overline{W_N^*W_N} = NI" /> も成り立つ。逆 DFT は <InlineMath math="x = \frac{1}{N}W_N^*X" /> と書けるので、DFT の逆写像である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                非自明な列で、DFT を計算してから逆 DFT で元に戻ることを確かめます。
            </p>

            <ContentBox type="example" title="Example 5.1-5 (DFT と逆 DFT の往復)">
                <p><InlineMath math="x = (1, 2, 3, 4)" /> とする。<InlineMath math="W_4" /> の各行との内積から</p>
                <BlockMath math="\begin{aligned} X_0 &= 1 + 2 + 3 + 4 = 10 \\ X_1 &= 1 - 2i - 3 + 4i = -2 + 2i \\ X_2 &= 1 - 2 + 3 - 4 = -2 \\ X_3 &= 1 + 2i - 3 - 4i = -2 - 2i \end{aligned}" />
                <p>である。逆 DFT で <InlineMath math="x_1" /> を計算すると、<InlineMath math="\omega_4^{-k} = i^k" /> より</p>
                <BlockMath math="\begin{aligned} x_1 &= \frac{1}{4}\big(10 + (-2 + 2i)i + (-2)(-1) + (-2 - 2i)(-i)\big) \\ &= \frac{1}{4}\big(10 + (-2 - 2i) + 2 + (-2 + 2i)\big) = 2 \end{aligned}" />
                <p>となり、元の値が戻る。</p>
            </ContentBox>

            <p className="leading-relaxed">
                DFT は、周期関数のフーリエ係数を数値的に求める方法とみなすこともできます。
            </p>

            <ContentBox type="remark" title="DFT とフーリエ係数の関係">
                <p>周期 <InlineMath math="2\pi" /> の関数 <InlineMath math="f" /> を <InlineMath math="x_n = f(2\pi n/N)" /> と標本化すると、<InlineMath math="\omega_N^{nk} = e^{-ik(2\pi n/N)}" /> なので</p>
                <BlockMath math="\frac{X_k}{N} = \frac{1}{2\pi}\sum_{n=0}^{N-1}f\Big(\frac{2\pi n}{N}\Big)e^{-ik\cdot 2\pi n/N}\cdot\frac{2\pi}{N}" />
                <p>となります。これはフーリエ係数 <InlineMath math="\displaystyle c_k = \frac{1}{2\pi}\int_0^{2\pi}f(x)e^{-ikx}dx" /> を、刻み <InlineMath math="2\pi/N" /> の台形公式（周期関数なので両端の扱いは不要）で近似したものです。ただし <InlineMath math="X_k" /> は <InlineMath math="k" /> について周期 <InlineMath math="N" /> なので、近似が意味を持つのは <InlineMath math="|k|" /> が <InlineMath math="N/2" /> より十分小さいときです。正確な関係は §5.4 のエイリアシング公式で与えます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「離散フーリエ変換（DFT）の定義」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §5.2 では「DFTの性質」を扱います。
            </p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>DFT は <InlineMath math="\displaystyle X_k = \sum_n x_n\omega_N^{nk}" />（<InlineMath math="\omega_N = e^{-2\pi i/N}" />）で定義され、<InlineMath math="k" /> について周期 <InlineMath math="N" /> を持つ。</li>
                    <li>1の冪根の和 <InlineMath math="\displaystyle \sum_n\omega_N^{nk}" /> は、<InlineMath math="k" /> が <InlineMath math="N" /> の倍数なら <InlineMath math="N" />、それ以外は 0 である。</li>
                    <li>フーリエ行列は <InlineMath math="W_N^*W_N = NI" /> を満たし、逆 DFT は <InlineMath math="\displaystyle x_n = \frac{1}{N}\sum_kX_k\omega_N^{-nk}" /> である。</li>
                    <li>標本列の DFT を <InlineMath math="N" /> で割ると、フーリエ係数の台形公式近似になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
