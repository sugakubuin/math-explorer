import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_3_1, Fig1_3_2 } from '../figures/Figures';

export default function CaratheodoryRadonHelly() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">凸包の点は、凸結合で表せました。では、いくつの点があれば足りるでしょうか。この問いから出発して、有限次元の凸集合に特有の3つの定理を導きます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">凸結合の定義には、点の個数の上限がありません。しかし <InlineMath math="n" /> 次元の空間では、実質的に必要な点の数は次元によって抑えられます。この有限性が、多くの議論を可能にします。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">カラテオドリの定理</h2>
            <p className="leading-relaxed">まず錐の場合を示します。1次従属な生成元があれば、係数を調整して1つ減らせる、というのが証明の考え方です。</p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (錐のカラテオドリの定理)">
                <p><InlineMath math="x \in \mathrm{cone}\,S" /> は、<InlineMath math="S" /> の1次独立な有限個の点の非負係数の結合で表せる。とくに、点の個数は <InlineMath math="n" /> 以下にできる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle x = \sum_{i=1}^m \lambda_i x_i" />（<InlineMath math="\lambda_i > 0" />）を、点の個数 <InlineMath math="m" /> が最小の表示とする。<InlineMath math="x_1, \ldots, x_m" /> が1次従属ならば、すべては <InlineMath math="0" /> でない <InlineMath math="\mu_i" /> で <InlineMath math="\displaystyle \sum \mu_i x_i = 0" /> となる。必要なら符号を変えて、ある <InlineMath math="\mu_i > 0" /> とする。<InlineMath math="\tau = \min\{\lambda_i/\mu_i \mid \mu_i > 0\}" /> とおくと、</p>
                <BlockMath math="x = \sum_{i=1}^m (\lambda_i - \tau\mu_i)\,x_i" />
                <p>の係数はすべて非負で、少なくとも1つは <InlineMath math="0" /> になる。これは <InlineMath math="m" /> の最小性に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">凸包の場合は、次元を1つ上げて錐の場合に帰着します。</p>

            <ContentBox type="theorem" title="Theorem 1.3-2 (カラテオドリの定理)">
                <p><InlineMath math="x \in \mathrm{conv}\,S" /> は、<InlineMath math="S" /> の <InlineMath math="n+1" /> 個以下の点の凸結合で表せる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S' = \{(s, 1) \mid s \in S\} \subset \mathbb{R}^{n+1}" /> とする。Theorem 1.2-1 より <InlineMath math="(x, 1) \in \mathrm{cone}\,S'" /> である。Theorem 1.3-1 より、<InlineMath math="\displaystyle (x,1) = \sum \lambda_i (x_i, 1)" /> と <InlineMath math="n+1" /> 個以下の点で書ける。第 <InlineMath math="n+1" /> 成分から <InlineMath math="\displaystyle \sum\lambda_i = 1" /> となり、これは凸結合である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体的な図形で、点の個数が減らせることを確かめます。</p>

            <ContentBox type="example" title="Example 1.3-1 (正方形の中の点)">
                <p>正方形の4頂点 <InlineMath math="(\pm1, \pm1)" /> の凸包の点は、3頂点の凸結合で表せる。たとえば <InlineMath math="(0, 1/2)" /> は、<InlineMath math="(1,1)" />、<InlineMath math="(-1,1)" />、<InlineMath math="(1,-1)" /> に係数 <InlineMath math="1/4" />、<InlineMath math="1/2" />、<InlineMath math="1/4" /> を与えた結合である。</p>
            </ContentBox>

            <Figure label="Figure 1.3-1" caption={<>正方形の中の点の凸結合。</>}>
                <Fig1_3_1 />
            </Figure>
            <p className="leading-relaxed">この定理の大事な帰結は、コンパクト性が保たれることです。</p>

            <ContentBox type="corollary" title="Corollary 1.3-1 (コンパクト集合の凸包)">
                <p><InlineMath math="S \subset \mathbb{R}^n" /> がコンパクトならば、<InlineMath math="\mathrm{conv}\,S" /> もコンパクトである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 1.3-2 より、<InlineMath math="\mathrm{conv}\,S" /> は、連続写像 <InlineMath math="\displaystyle (\lambda, x_1, \ldots, x_{n+1}) \mapsto \sum\lambda_i x_i" /> による <InlineMath math="\Delta_{n+1} \times S^{n+1}" /> の像である。定義域はコンパクトなので、像もコンパクトである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">閉集合の凸包は閉とは限りません。直線 <InlineMath math="x_2 = 0" /> と点 <InlineMath math="(0,1)" /> の和集合の凸包は、帯 <InlineMath math="0 \le x_2 < 1" /> に点 <InlineMath math="(0,1)" /> を加えた集合です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">点の個数が次元で抑えられると、凸包の点は、有限個の点と有限個の係数というパラメータで表せます。パラメータの動く範囲がコンパクトなので、収束する部分列を取り出す議論が使えます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ラドンの定理とヘリーの定理</h2>
            <p className="leading-relaxed">点が多すぎると、凸包が必ず重なります。</p>

            <ContentBox type="theorem" title="Theorem 1.3-3 (ラドンの定理)">
                <p><InlineMath math="\mathbb{R}^n" /> の <InlineMath math="m \ge n+2" /> 個の点は、凸包が交わる2つの組に分割できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n+1" /> 個の未知数より多い <InlineMath math="m" /> 個のベクトル <InlineMath math="(x_i, 1) \in \mathbb{R}^{n+1}" /> は1次従属である。よって、すべては <InlineMath math="0" /> でない <InlineMath math="\mu_i" /> で <InlineMath math="\displaystyle \sum\mu_i x_i = 0" />、<InlineMath math="\displaystyle \sum \mu_i = 0" /> となる。<InlineMath math="I = \{i \mid \mu_i > 0\}" />、<InlineMath math="J" /> をその補集合とすると、<InlineMath math="I, J" /> は空でない。<InlineMath math="\displaystyle s = \sum_{i\in I}\mu_i > 0" /> とおくと</p>
                <BlockMath math="\sum_{i \in I}\frac{\mu_i}{s}x_i = \sum_{j \in J}\frac{-\mu_j}{s}x_j" />
                <p>で、両辺はそれぞれの組の凸結合である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">平面の場合に、2つの組の取り方を見ておきます。</p>

            <ContentBox type="example" title="Example 1.3-2 (平面の4点)">
                <p>平面の4点は、1点が他の3点の三角形に含まれるか、4点が凸四角形をなして2本の対角線が交わるかである。同一直線上にある場合も含めて、いずれも2組の凸包が交わる。</p>
            </ContentBox>

            <Figure label="Figure 1.3-2" caption={<>平面の 4 点の 2 つの場合。</>}>
                <Fig1_3_2 />
            </Figure>
            <p className="leading-relaxed">ラドンの定理から、凸集合の族の共通部分に関する定理が得られます。</p>

            <ContentBox type="theorem" title="Theorem 1.3-4 (ヘリーの定理)">
                <p><InlineMath math="C_1, \ldots, C_m" />（<InlineMath math="m \ge n+1" />）を <InlineMath math="\mathbb{R}^n" /> の凸集合とする。どの <InlineMath math="n+1" /> 個も共通点をもつならば、<InlineMath math="m" /> 個すべてが共通点をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="m" /> に関する帰納法で示す。<InlineMath math="m = n+1" /> は仮定そのものである。<InlineMath math="m \ge n+2" /> とする。帰納法の仮定より、<InlineMath math="C_i" /> を除いた <InlineMath math="m-1" /> 個は共通点 <InlineMath math="x_i" /> をもつ。Theorem 1.3-3 により、<InlineMath math="x_1, \ldots, x_m" /> は凸包が点 <InlineMath math="z" /> で交わる2組 <InlineMath math="I, J" /> に分かれる。任意の番号 <InlineMath math="k" /> は、<InlineMath math="I" /> か <InlineMath math="J" /> の少なくとも一方に属さない。たとえば <InlineMath math="k \notin I" /> ならば、<InlineMath math="i \in I" /> の <InlineMath math="x_i" /> はすべて <InlineMath math="C_k" /> に属するので、<InlineMath math="z \in C_k" /> である。よって <InlineMath math="z" /> はすべての <InlineMath math="C_k" /> に属する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">無限個の場合は、コンパクト性を補います。</p>

            <ContentBox type="corollary" title="Corollary 1.3-2 (無限族のヘリーの定理)">
                <p><InlineMath math="\mathbb{R}^n" /> のコンパクト凸集合の族（<InlineMath math="n+1" /> 個以上）で、どの <InlineMath math="n+1" /> 個も共通点をもつならば、族全体が共通点をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 1.3-4 より、任意の有限個は共通点をもつ。コンパクト集合の閉部分集合の族が有限交叉性をもてば、全体の共通部分は空でない（位相空間論）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="組合せ的な凸幾何">
                <p>カラテオドリ、ラドン、ヘリーの3定理は、いずれも次元 <InlineMath math="n" /> だけで決まる個数が現れます。これらは離散幾何や計算幾何の出発点で、色つき版やトヴェルベリの定理など、多くの一般化が研究されています。</p>
            </ContentBox>
            <p className="leading-relaxed">本節の3つの定理は、いずれも次元の数が本質的に現れるものでした。無限次元の空間では、そのままの形では成り立ちません。次節では、集合の内部についての有限次元特有の性質を調べます。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>凸包の点は <InlineMath math="n+1" /> 個以下の点の凸結合で表せる（Theorem 1.3-2）。</li>
                    <li>コンパクト集合の凸包はコンパクトである（Corollary 1.3-1）。</li>
                    <li><InlineMath math="n+2" /> 個の点は、凸包が交わる2組に分けられる（Theorem 1.3-3）。</li>
                    <li>どの <InlineMath math="n+1" /> 個も交わる凸集合族は、全体で交わる（Theorem 1.3-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
