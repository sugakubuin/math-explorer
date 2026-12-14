import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_2_1, Fig1_2_3 } from '../figures/Figures';

export default function CellDecompositionsOfSpheresAndSurfaces() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">前節で CW 複体の定義を与えたので、本節では、代表的な空間の胞体分割を具体的に作ります。球面、射影空間、閉曲面です。これらは、以降の章でホモロジーを計算するときの、基本的な例になります。どの場合も、Proposition 1.1-3 の判定法を使って、全単射性を確かめるだけで、CW 構造であることが示せます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">球面の胞体分割</h2>

            <p className="leading-relaxed">球面 <InlineMath math="S^n" /> には、胞体2個の分割（Example 1.1-2 (1)）のほかに、赤道で上下に分ける、次の分割があります。</p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (球面の胞体分割)">
                <p>球面 <InlineMath math="S^n" /> は、各次元 <InlineMath math="k = 0, 1, \ldots, n" /> に、ちょうど2個ずつの <InlineMath math="k" /> 次元胞体をもつ CW 構造をもつ。胞体の個数は、全部で <InlineMath math="2(n+1)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S^k \subset \mathbb{R}^{k+1}" /> を、<InlineMath math="S^n" /> の部分空間 <InlineMath math="\{x : x_{k+2} = \cdots = x_{n+1} = 0\}" /> と同一視する。<InlineMath math="S^0" /> は2点からなる。<InlineMath math="k \ge 1" /> について、写像 <InlineMath math="\Phi_\pm : D^k \to S^k" /> を、次で定める。</p>
                <BlockMath math="\Phi_\pm(y) = \bigl(y,\ \pm\sqrt{1 - |y|^2}\bigr)" />
                <p><InlineMath math="\Phi_+ \sqcup \Phi_-" /> は、内部 <InlineMath math="|y| < 1" /> で単射で、像は <InlineMath math="S^k \setminus S^{k-1}" />（最後の座標が0でない点）になる。また、<InlineMath math="|y| = 1" /> のとき <InlineMath math="\Phi_\pm(y) = (y, 0) \in S^{k-1}" /> である。<InlineMath math="S^k" /> はコンパクトなハウスドルフ空間なので、Proposition 1.1-3 より、<InlineMath math="S^k = S^{k-1} \cup D^k_+ \cup D^k_-" /> である。<InlineMath math="k" /> について帰納的に、結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この分割の様子は、<InlineMath math="n = 1" /> では、円周を2つの頂点と2つの弧に分けること、<InlineMath math="n = 2" /> では、球面を赤道の2点と2つの半円と2つの半球に分けることに対応します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">射影空間の胞体分割</h2>

            <p className="leading-relaxed">実射影空間 <InlineMath math="\mathbb{R}P^n" /> は、<InlineMath math="S^n" /> の対蹠点 <InlineMath math="x, -x" /> を同一視した商空間で、斉次座標 <InlineMath math="[x_0 : \cdots : x_n]" /> で表されます（3-13 位相幾何学 の Definition 5.2-1）。<InlineMath math="S^n" /> のコンパクト性から、<InlineMath math="\mathbb{R}P^n" /> はコンパクトです。<InlineMath math="\mathbb{R}P^{n-1}" /> は、最後の座標が0の点の集合として、<InlineMath math="\mathbb{R}P^n" /> の閉部分空間とみなします。</p>

            <ContentBox type="proposition" title="Proposition 1.2-2 (実射影空間の胞体分割)">
                <p><InlineMath math="\mathbb{R}P^n" /> は、各次元 <InlineMath math="k = 0, 1, \ldots, n" /> に、ちょうど1個ずつの <InlineMath math="k" /> 次元胞体をもつ CW 構造をもつ。<InlineMath math="k" /> 骨格は <InlineMath math="\mathbb{R}P^k" /> であり、<InlineMath math="n" /> 次元胞体の接着写像は、二重被覆 <InlineMath math="S^{n-1} \to \mathbb{R}P^{n-1}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Phi : D^n \to \mathbb{R}P^n" /> を、次で定める。</p>
                <BlockMath math="\Phi(y) = \bigl[y_1 : \cdots : y_n : \sqrt{1 - |y|^2}\bigr]" />
                <p>最後の座標が <InlineMath math="0" /> でない点は、最後の座標が正で、長さ1の代表元を、ただ1つもつ。したがって <InlineMath math="\Phi" /> は、内部で単射で、像は <InlineMath math="\mathbb{R}P^n \setminus \mathbb{R}P^{n-1}" /> である。<InlineMath math="|y| = 1" /> のとき、<InlineMath math="\Phi(y) = [y : 0] \in \mathbb{R}P^{n-1}" /> で、この制限 <InlineMath math="S^{n-1} \to \mathbb{R}P^{n-1}" /> は、商写像（二重被覆）である。Proposition 1.1-3 より、<InlineMath math="\mathbb{R}P^n = \mathbb{R}P^{n-1} \cup D^n" /> である。<InlineMath math="n" /> について帰納的に、結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な低次元の場合を見ておきます。</p>

            <ContentBox type="example" title="Example 1.2-1 (射影直線と射影平面)">
                <p><InlineMath math="\mathbb{R}P^1" /> は、0次元胞体1個と1次元胞体1個からなり、円周と同相である。<InlineMath math="\mathbb{R}P^2" /> は、<InlineMath math="\mathbb{R}P^1 = S^1" /> に、2次元胞体を、接着写像 <InlineMath math="S^1 \to S^1" />、<InlineMath math="z \mapsto z^2" /> で貼り合わせた空間である。胞体の個数は、<InlineMath math="1, 1, 1" /> である。</p>
            </ContentBox>

            <Figure label="Figure 1.2-1" caption={<>実射影平面の胞体構造。</>}>
                <Fig1_2_1 />
            </Figure>

            <p className="leading-relaxed">複素数の場合も、同様の分割が得られます。まず、複素射影空間を定義します。</p>

            <ContentBox type="definition" title="Definition 1.2-1 (複素射影空間)">
                <p><InlineMath math="\mathbb{C}^{n+1} \setminus \{0\}" /> を、次の同値関係で割った商空間を、<b>複素射影空間（complex projective space）</b>といい、<InlineMath math="\mathbb{C}P^n" /> と書く。</p>
                <BlockMath math="(z_0, \ldots, z_n) \sim (\lambda z_0, \ldots, \lambda z_n) \qquad (\lambda \in \mathbb{C}^\times)" />
                <p>同値類を <InlineMath math="[z_0 : \cdots : z_n]" /> と書く。長さ1の代表元がとれるので、<InlineMath math="\mathbb{C}P^n" /> は、<InlineMath math="S^{2n+1}" /> を、<InlineMath math="S^1" /> の作用 <InlineMath math="z \mapsto \lambda z" />（<InlineMath math="|\lambda| = 1" />）で割った商空間でもあり、コンパクトなハウスドルフ空間である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-2 (複素射影直線)">
                <p><InlineMath math="\mathbb{C}P^1" /> は、<InlineMath math="[z_0 : z_1] \mapsto z_0/z_1 \in \mathbb{C} \cup \{\infty\}" /> によって、リーマン球面 <InlineMath math="S^2" /> と同一視される。</p>
            </ContentBox>

            <p className="leading-relaxed">複素射影空間についても、実の場合と同じ方法で、胞体分割が得られます。</p>

            <ContentBox type="proposition" title="Proposition 1.2-3 (複素射影空間の胞体分割)">
                <p><InlineMath math="\mathbb{C}P^n" /> は、各偶数次元 <InlineMath math="0, 2, 4, \ldots, 2n" /> に、ちょうど1個ずつの胞体をもち、奇数次元には胞体をもたない CW 構造をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="D^{2n} \subset \mathbb{C}^n" /> として、<InlineMath math="\Phi : D^{2n} \to \mathbb{C}P^n" /> を、次で定める。</p>
                <BlockMath math="\Phi(w) = \bigl[w_1 : \cdots : w_n : \sqrt{1 - |w|^2}\bigr]" />
                <p>最後の座標が <InlineMath math="0" /> でない点は、最後の座標が正の実数で、長さ1の代表元を、ただ1つもつ（<InlineMath math="\lambda" /> の偏角が、最後の座標の偏角で決まるため）。よって <InlineMath math="\Phi" /> は内部で単射で、像は <InlineMath math="\mathbb{C}P^n \setminus \mathbb{C}P^{n-1}" /> である。<InlineMath math="|w| = 1" /> では、<InlineMath math="\Phi(w) \in \mathbb{C}P^{n-1}" /> である。Proposition 1.1-3 より、<InlineMath math="\mathbb{C}P^n = \mathbb{C}P^{n-1} \cup D^{2n}" /> で、帰納的に結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">閉曲面の胞体分割</h2>

            <p className="leading-relaxed">閉曲面は、多角形の辺を貼り合わせて作られます（3-13 位相幾何学 の Definition 5.3-2）。この貼り合わせを、胞体の接着として読み直します。</p>

            <ContentBox type="definition" title="Definition 1.2-2 (辺の貼り合わせ語から作る複体)">
                <p>正 <InlineMath math="2m" /> 角形 <InlineMath math="P" /> の辺を、境界に沿って順に、文字 <InlineMath math="a, b, \ldots" /> と、その向き（<InlineMath math="a" /> か <InlineMath math="a^{-1}" />）で記した語 <InlineMath math="w" /> を考える。ただし、各文字は、ちょうど2回現れる。</p>
                <p>同じ文字の辺を、向きを込めて貼り合わせたときに同一視される頂点の同値類を、頂点とし、文字を辺とする有限グラフ <InlineMath math="G_w" /> に、<InlineMath math="P" /> を、境界 <InlineMath math="\partial P" /> を語 <InlineMath math="w" /> に沿って <InlineMath math="G_w" /> に写す接着写像 <InlineMath math="f_w : \partial P \to G_w" /> で貼り合わせた空間を、<InlineMath math="X_w" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-3 (語から作る複体の例)">
                <p>(1) 語 <InlineMath math="w = aba^{-1}b^{-1}" /> から得られる <InlineMath math="X_w" /> は、トーラス <InlineMath math="T^2 = S^1 \times S^1" /> である。正方形の向かい合う辺を、同じ向きに貼り合わせる。</p>
                <p>(2) 語 <InlineMath math="w = aa" /> から得られる <InlineMath math="X_w" /> は、実射影平面 <InlineMath math="\mathbb{R}P^2" /> である（Example 1.2-1 と同じく、<InlineMath math="S^1" /> に <InlineMath math="z \mapsto z^2" /> で2次元胞体を貼り合わせる）。</p>
                <p>(3) 語 <InlineMath math="w = abab^{-1}" /> から得られる <InlineMath math="X_w" /> は、クラインの壺である。</p>
            </ContentBox>

            <Figure label="Figure 1.2-2" caption={<>語から作る複体の例。</>}>
                <Fig1_2_3 />
            </Figure>

            <p className="leading-relaxed">標準的な閉曲面に対応する語では、頂点が1つにまとまります。これを使うと、胞体の個数が簡単に数えられます。</p>

            <ContentBox type="proposition" title="Proposition 1.2-4 (標準的な閉曲面の胞体の個数)">
                <p>(1) 種数 <InlineMath math="g \ge 1" /> の向き付け可能な閉曲面 <InlineMath math="\Sigma_g" /> は、語 <InlineMath math="w = a_1 b_1 a_1^{-1} b_1^{-1} \cdots a_g b_g a_g^{-1} b_g^{-1}" /> から作られ、頂点1個、辺 <InlineMath math="2g" /> 個、2次元胞体1個からなる。</p>
                <p>(2) 種数 <InlineMath math="k \ge 1" /> の向き付け不可能な閉曲面 <InlineMath math="N_k" /> は、語 <InlineMath math="w = a_1 a_1 a_2 a_2 \cdots a_k a_k" /> から作られ、頂点1個、辺 <InlineMath math="k" /> 個、2次元胞体1個からなる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 多角形の頂点を、境界に沿って <InlineMath math="v_0, v_1, \ldots, v_{4g-1}, v_{4g} = v_0" /> とする。<InlineMath math="i" /> 番目のブロック <InlineMath math="a_i b_i a_i^{-1} b_i^{-1}" /> は、頂点 <InlineMath math="v_{4i-4}, \ldots, v_{4i}" /> の間の4辺である。このブロックで、1つ目の <InlineMath math="a_i" /> は <InlineMath math="v_{4i-4} \to v_{4i-3}" />、3つ目（<InlineMath math="a_i^{-1}" />）は、<InlineMath math="a_i" /> を <InlineMath math="v_{4i-1} \to v_{4i-2}" /> と向き付ける。よって <InlineMath math="v_{4i-4} \sim v_{4i-1}" /> と <InlineMath math="v_{4i-3} \sim v_{4i-2}" /> である。同様に、<InlineMath math="b_i" /> は、2つ目が <InlineMath math="v_{4i-3} \to v_{4i-2}" />、4つ目（<InlineMath math="b_i^{-1}" />）が <InlineMath math="v_{4i} \to v_{4i-1}" /> と向き付けられるので、<InlineMath math="v_{4i-3} \sim v_{4i}" /> と <InlineMath math="v_{4i-2} \sim v_{4i-1}" /> が従う。以上から、<InlineMath math="v_{4i-4} \sim \cdots \sim v_{4i}" /> の5点がすべて同一視される。隣り合うブロックは頂点 <InlineMath math="v_{4i}" /> を共有するので、すべての頂点が1つに同一視される。辺は <InlineMath math="2g" /> 個、多角形は1個である。</p>
                <p>(2) 1つ目の <InlineMath math="a_i" /> が <InlineMath math="v_{2i-2} \to v_{2i-1}" />、2つ目の <InlineMath math="a_i" /> が <InlineMath math="v_{2i-1} \to v_{2i}" /> と向き付けられるので、始点どうし、終点どうしを同一視して、<InlineMath math="v_{2i-2} \sim v_{2i-1} \sim v_{2i}" /> となる。したがって、すべての頂点が1つになる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">個数を、具体的な曲面について確認します。</p>

            <ContentBox type="example" title="Example 1.2-4 (トーラスとクラインの壺の胞体の個数)">
                <p>トーラス <InlineMath math="T^2 = \Sigma_1" /> は、胞体が <InlineMath math="1 + 2 + 1 = 4" /> 個である。また、クラインの壺は、語 <InlineMath math="abab^{-1}" /> から作られ、頂点 <InlineMath math="v_0, \ldots, v_3" /> が、<InlineMath math="a" /> の貼り合わせで <InlineMath math="v_0 \sim v_2" />、<InlineMath math="v_1 \sim v_3" />、<InlineMath math="b" /> の貼り合わせで <InlineMath math="v_1 \sim v_0" />、<InlineMath math="v_2 \sim v_3" /> となって、頂点1個、辺2個、2次元胞体1個からなる。</p>
            </ContentBox>

            <p className="leading-relaxed">胞体分割に関する注意を述べておきます。</p>

            <ContentBox type="remark" title="胞体分割の自由度">
                <p>同じ曲面でも、胞体分割は一通りではありません。たとえば、球面は、胞体2個の分割、語 <InlineMath math="aa^{-1}" /> による分割（頂点2個、辺1個、面1個）、赤道を使った Proposition 1.2-1 の分割など、いくつもの分割をもちます。それでも、次節以降で調べるように、胞体の個数の交代和は、分割によらない量です。これは、ホモロジー群の階数で表されるためで、第5章の胞体ホモロジーで、あらためて証明します。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="S^n" /> は、各次元に2個ずつの胞体をもつ分割をもつ（Proposition 1.2-1）。</li>
                    <li><InlineMath math="\mathbb{R}P^n" /> は各次元1個、<InlineMath math="\mathbb{C}P^n" /> は各偶数次元1個の胞体をもつ（Proposition 1.2-2, Proposition 1.2-3）。</li>
                    <li>閉曲面は、多角形の辺の貼り合わせ語から作られ、<InlineMath math="\Sigma_g" /> は <InlineMath math="(1, 2g, 1)" />、<InlineMath math="N_k" /> は <InlineMath math="(1, k, 1)" /> 個の胞体をもつ（Proposition 1.2-4）。</li>
                    <li>胞体分割は、空間に対して一意ではない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
