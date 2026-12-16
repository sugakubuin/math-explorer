import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_6_1, Fig3_6_2, Fig3_6_3 } from '../figures/Figures';

export default function BifurcationAndChaosIntro() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                方程式がパラメータを含むとき、パラメータを少し変えただけで、平衡点が生まれたり消えたり、安定性が入れ替わったりすることがあります。この節では、そうした定性的な変化（分岐）の代表例を調べ、周期軌道の安定性を調べる道具としてポアンカレ写像を導入します。最後に、決定論的な系に現れる予測不能な振る舞い（カオス）を簡単な写像で観察します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">現実の系には、温度や流量、感染率のような、外から調節できる値が含まれます。その値を動かしたとき、解の様子がどこで質的に変わるかを知ることは、応用上とても重要です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">分岐理論の基礎</h2>

            <p className="leading-relaxed">
                パラメータ <InlineMath math="\mu" /> を含む自律系 <InlineMath math="x' = f(x, \mu)" /> を考えます。
            </p>

            <ContentBox type="definition" title="Definition 3.6-1 (分岐)">
                <p>パラメータ <InlineMath math="\mu" /> の変化によって、平衡点の個数や安定性、周期軌道の有無など、相図の定性的な構造が変わることを<b>分岐</b>（bifurcation）という。変化が起こる <InlineMath math="\mu" /> の値を<b>分岐値</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.6-1 (サドル・ノード分岐)">
                <p><InlineMath math="x' = \mu - x^2" /> の平衡点は <InlineMath math="x^2 = \mu" /> の解である。<InlineMath math="\mu > 0" /> では <InlineMath math="\pm\sqrt{\mu}" /> の 2 個、<InlineMath math="\mu = 0" /> では 1 個、<InlineMath math="\mu < 0" /> では 0 個である。<InlineMath math="f'(x) = -2x" /> なので、<InlineMath math="\sqrt{\mu}" /> では <InlineMath math="f' < 0" /> で安定、<InlineMath math="-\sqrt{\mu}" /> では <InlineMath math="f' > 0" /> で不安定である（1 次元の線形化、Theorem 3.3-2）。<InlineMath math="\mu" /> を減らすと 2 つの平衡点が近づき、<InlineMath math="\mu = 0" /> で衝突して消える。これをサドル・ノード分岐（鞍点-ノード分岐）という。</p>
            </ContentBox>

            <Figure label="Figure 3.6-1" caption={<>サドル・ノード分岐の分岐図。<InlineMath math="\mu>0" /> で平衡点 <InlineMath math="\pm\sqrt{\mu}" /> が 2 個あり、<InlineMath math="\mu=0" /> で衝突して消える。</>}>
                <Fig3_6_1 />
            </Figure>

            <p className="leading-relaxed">つぎに、平衡点が 3 個に増える分岐を調べます。</p>

            <ContentBox type="example" title="Example 3.6-2 (ピッチフォーク分岐)">
                <p><InlineMath math="x' = \mu x - x^3" /> では <InlineMath math="f'(x) = \mu - 3x^2" /> である。<InlineMath math="\mu < 0" /> では平衡点は 0 だけで、<InlineMath math="f'(0) = \mu < 0" /> なので安定である。<InlineMath math="\mu > 0" /> では <InlineMath math="f'(0) = \mu > 0" /> で原点は不安定になり、新たに平衡点 <InlineMath math="\pm\sqrt{\mu}" /> が生まれる。<InlineMath math="f'(\pm\sqrt{\mu}) = -2\mu < 0" /> なのでこれらは安定である。分岐図が熊手の形をしているので、ピッチフォーク分岐という。</p>
            </ContentBox>

            <Figure label="Figure 3.6-2" caption={<>ピッチフォーク分岐の分岐図。<InlineMath math="\mu>0" /> で <InlineMath math="0" /> は不安定になり、安定な <InlineMath math="\pm\sqrt{\mu}" /> が現れる。</>}>
                <Fig3_6_2 />
            </Figure>

            <p className="leading-relaxed">平面の系では、周期軌道が生まれる分岐もあります。</p>

            <ContentBox type="example" title="Example 3.6-3 (ホップ分岐)">
                <p>極座標で <InlineMath math="r' = r(\mu - r^2)" />、<InlineMath math="\theta' = 1" /> となる系を考える。直交座標では原点での線形化は <InlineMath math="\begin{pmatrix}\mu&-1\\1&\mu\end{pmatrix}" /> で、固有値は <InlineMath math="\mu \pm i" /> である。<InlineMath math="\mu < 0" /> では原点は安定スパイラルで、すべての解が原点に近づく。<InlineMath math="\mu > 0" /> では原点は不安定スパイラルとなり、<InlineMath math="r' = 0" /> から半径 <InlineMath math="\sqrt{\mu}" /> の周期軌道が現れる。<InlineMath math="r < \sqrt{\mu}" /> で <InlineMath math="r' > 0" />、<InlineMath math="r > \sqrt{\mu}" /> で <InlineMath math="r' < 0" /> なので、これは安定なリミットサイクルである。固有値の組が虚軸を横切るときに周期軌道が生まれるこの分岐を、ホップ分岐（アンドロノフ＝ホップ分岐）という。</p>
            </ContentBox>

            <p className="leading-relaxed">
                3 つの例では、分岐値で線形化の固有値の実部が 0 になっています。これは一般的な事実です。
            </p>

            <ContentBox type="remark" title="分岐の一般論">
                <p>平衡点が双曲型である限り、パラメータを少し変えても相図の構造は変わりません（§3.1）。したがって分岐が起こるのは、線形化の固有値が虚軸上にくるときです。実の固有値が 0 を通過するとサドル・ノード分岐やピッチフォーク分岐が、複素共役な固有値の組が虚軸を横切るとホップ分岐が起こります。分岐が起こるための一般的な条件（横断性条件など）は、力学系理論で扱います。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">平衡点の分岐に続いて、周期的な振る舞いを扱う方法を見ます。軌道全体を追う代わりに、決まった場所を通るたびの位置だけを記録するのが着眼点です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ポアンカレ写像とカオス入門</h2>

            <p className="leading-relaxed">
                周期軌道の安定性を調べるには、軌道を横切る断面を置き、解がその断面に戻ってくるたびに位置を記録します。こうして連続時間の流れを離散的な写像に置き換えます。
            </p>

            <ContentBox type="definition" title="Definition 3.6-2 (ポアンカレ写像)">
                <p>周期軌道 <InlineMath math="\Gamma" /> と 1 点で横断的に交わる断面（2 次元では線分）<InlineMath math="\Sigma" /> をとる。<InlineMath math="\Sigma" /> 上の点 <InlineMath math="p" /> から出た解が、次に <InlineMath math="\Sigma" /> に戻る点を <InlineMath math="P(p)" /> とする写像 <InlineMath math="P" /> を<b>ポアンカレ写像</b>（第 1 回帰写像）という。<InlineMath math="\Gamma \cap \Sigma" /> の点は <InlineMath math="P" /> の不動点である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.6-4 (リミットサイクルのポアンカレ写像)">
                <p>Example 3.6-3 で <InlineMath math="\mu = 1" /> とし、断面を正の <InlineMath math="x" /> 軸（<InlineMath math="\theta = 0" />）とする。<InlineMath math="\theta' = 1" /> なので戻る時間は <InlineMath math="2\pi" /> である。<InlineMath math="u = r^{-2}" /> とおくと <InlineMath math="u' = -2r^{-3}r' = -2(u - 1)" /> なので <InlineMath math="u(t) = 1 + (u_0 - 1)e^{-2t}" /> であり</p>
                <BlockMath math="P(r) = \big(1 + (r^{-2} - 1)e^{-4\pi}\big)^{-1/2}" />
                <p>を得る。<InlineMath math="P(1) = 1" /> で、微分すると <InlineMath math="P'(r) = u^{-3/2}r^{-3}e^{-4\pi}" /> なので</p>
                <BlockMath math="P'(1) = e^{-4\pi} \approx 3.5 \times 10^{-6} < 1" />
                <p>である。不動点の近くでは <InlineMath math="|P(r) - 1| \approx P'(1)|r - 1|" /> なので、近くの解は 1 周ごとにリミットサイクルに急速に近づく。すなわちリミットサイクルは安定である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.6-5 (ロジスティック写像)">
                <p>写像 <InlineMath math="x_{n+1} = g(x_n) = ax_n(1 - x_n)" />（<InlineMath math="0 < a \le 4" />）は <InlineMath math="[0, 1]" /> を自分自身に写す。<InlineMath math="0" /> でない不動点は <InlineMath math="x^* = 1 - 1/a" /> で、<InlineMath math="g'(x^*) = 2 - a" /> である。<InlineMath math="|g'(x^*)| < 1" />、すなわち <InlineMath math="1 < a < 3" /> のとき、近くの点列は <InlineMath math="x^*" /> に収束する。</p>
                <p><InlineMath math="a = 3.8" /> で初期値 <InlineMath math="0.4" /> と <InlineMath math="0.4001" /> から反復すると、数値計算では差は 10 回で約 <InlineMath math="0.02" />、25 回で約 <InlineMath math="0.28" /> となり、30 回前後で 2 つの点列は無関係な値をとる。差の平均的な拡大率の対数（リャプノフ指数）<InlineMath math="\lim\frac{1}{N}\sum\ln|g'(x_n)|" /> は数値的に約 <InlineMath math="0.43 > 0" /> であり、初期値の誤差が平均して 1 回あたり約 <InlineMath math="e^{0.43} \approx 1.5" /> 倍に拡大する。</p>
            </ContentBox>

            <Figure label="Figure 3.6-3" caption={<>ロジスティック写像（<InlineMath math="a=3.8" />）の反復。初期値 <InlineMath math="0.4" /> と <InlineMath math="0.4001" /> の差は、10 回で約 <InlineMath math="0.02" />、25 回で約 <InlineMath math="0.28" /> になる。</>}>
                <Fig3_6_3 />
            </Figure>

            <p className="leading-relaxed">これで常微分方程式の定性的な理論を一通り見ました。次の章からは、複数の変数についての偏微分を含む方程式に進みます。</p>

            <p className="leading-relaxed">
                ロジスティック写像の例は、規則が完全に決まっていても、長期の予測が事実上不可能になることを示しています。
            </p>

            <ContentBox type="remark" title="カオス">
                <p>決定論的な系に現れる、初期値への鋭敏な依存性（正のリャプノフ指数）を伴う複雑な振る舞いをカオスといいます。連続時間の自律系では、ポアンカレ＝ベンディクソンの定理（Theorem 3.4-1）のために 2 次元ではカオスは起こらず、3 次元以上で初めて現れます。ローレンツ系のポアンカレ写像は、ロジスティック写像に似た 1 次元写像で近似できることが知られています。カオスの厳密な定義や周期倍分岐の理論は、力学系理論で扱います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「分岐理論・ポアンカレ写像・カオス入門」の内容を、次にまとめます。次の第4章では「偏微分方程式入門」を学びます。
            </p>

            <ContentBox type="note" title="§3.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>パラメータの変化で相図の構造が変わることを分岐といい、線形化の固有値が虚軸上にくるときに起こる。</li>
                    <li>サドル・ノード分岐では平衡点の組が生成・消滅し、ピッチフォーク分岐では安定性の交代とともに平衡点が分かれ、ホップ分岐では周期軌道が生まれる。</li>
                    <li>ポアンカレ写像は周期軌道を不動点に置き換え、<InlineMath math="|P'| < 1" /> なら周期軌道は安定である。</li>
                    <li>ロジスティック写像では、正のリャプノフ指数を持つカオス的な振る舞いが現れる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
