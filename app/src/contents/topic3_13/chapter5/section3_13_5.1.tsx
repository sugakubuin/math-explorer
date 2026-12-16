import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SectionSpheresAndDimensions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                円周 <InlineMath math="S^1" /> の基本群は <InlineMath math="\mathbb{Z}" /> でした（Theorem 3.1-1）。では、高次元の球面 <InlineMath math="S^n" />（<InlineMath math="n \geqq 2" />）の基本群はどうなるでしょうか。この節では、ファン・カンペンの定理（Theorem 4.2-1）を用いて、<InlineMath math="S^n" /> が単連結であることを示します。さらに、その応用として、平面 <InlineMath math="\mathbb{R}^2" /> と <InlineMath math="\mathbb{R}^n" />（<InlineMath math="n \geqq 3" />）が同相でないことを証明します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">高次元球面の単連結性</h2>

            <p className="leading-relaxed">
                まず、原点を除いた空間が球面とホモトピー同値であることを確認します。
            </p>

            <ContentBox type="lemma" title={<span>Lemma 5.1-1 (<InlineMath math="\mathbb{R}^n \setminus \{0\}" /> の変形レトラクション)</span>}>
                <p><InlineMath math="n \geqq 1" /> とする。包含写像 <InlineMath math="i : S^{n-1} \to \mathbb{R}^n \setminus \{0\}" /> と、写像 <InlineMath math="r(x) = x/|x|" /> について、<InlineMath math="r \circ i = \mathrm{id}" /> かつ <InlineMath math="i \circ r \simeq \mathrm{id}" /> である。したがって <InlineMath math="\mathbb{R}^n \setminus \{0\} \simeq S^{n-1}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|x| = 1" /> のとき <InlineMath math="r(x) = x" /> であるから <InlineMath math="r \circ i = \mathrm{id}" /> である。</p>
                <BlockMath math="H(x, t) = (1 - t)\,x + t\,\frac{x}{|x|}" />
                <p>とおく。<InlineMath math="H(x, t) = \bigl(1 - t + t/|x|\bigr)x" /> で、括弧の中は正であるから <InlineMath math="H(x, t) \ne 0" /> であり、<InlineMath math="H" /> は <InlineMath math="(\mathbb{R}^n \setminus \{0\}) \times I" /> から <InlineMath math="\mathbb{R}^n \setminus \{0\}" /> への連続写像である。<InlineMath math="H(\cdot, 0) = \mathrm{id}" />、<InlineMath math="H(\cdot, 1) = i \circ r" /> であるから、<InlineMath math="i \circ r \simeq \mathrm{id}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.1-1 (原点を除いた空間の基本群)">
                <p>Lemma 5.1-1 と Corollary 2.3-1 により、<InlineMath math="\pi_1(\mathbb{R}^2 \setminus \{0\}) \cong \pi_1(S^1) \cong \mathbb{Z}" /> である。<InlineMath math="n = 3" /> のときは <InlineMath math="\mathbb{R}^3 \setminus \{0\} \simeq S^2" /> であり、<InlineMath math="n = 1" /> のときは <InlineMath math="\mathbb{R} \setminus \{0\} \simeq S^0" />（2 点）で、これは弧状連結でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                球面を、北極と南極をそれぞれ除いた 2 つの開集合で覆い、ファン・カンペンの定理を用います。Example 4.2-1 の <InlineMath math="n = 2" /> の議論を、一般の <InlineMath math="n" /> に拡張します。
            </p>

            <ContentBox type="theorem" title={<span>Theorem 5.1-1 (<InlineMath math="S^n" /> の単連結性)</span>}>
                <p><InlineMath math="n \geqq 2" /> のとき、<InlineMath math="S^n" /> は単連結である。</p>
                <BlockMath math="\pi_1(S^n) = 1 \qquad (n \geqq 2)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="N = (0, \ldots, 0, 1)" />、<InlineMath math="S = (0, \ldots, 0, -1)" /> とし、<InlineMath math="U = S^n \setminus \{N\}" />、<InlineMath math="V = S^n \setminus \{S\}" /> とおく。ともに <InlineMath math="S^n" /> の開集合で、<InlineMath math="U \cup V = S^n" /> である。</p>
                <p className="mt-4">立体射影 <InlineMath math="x \mapsto \dfrac{(x_1, \ldots, x_n)}{1 - x_{n+1}}" /> は、<InlineMath math="U" /> から <InlineMath math="\mathbb{R}^n" /> への同相写像である（逆写像は連続）。<InlineMath math="V" /> についても同様であるから、<InlineMath math="U, V" /> はともに <InlineMath math="\mathbb{R}^n" /> と同相で、可縮であり、単連結である（Proposition 2.3-2）。</p>
                <p className="mt-4"><InlineMath math="U \cap V = S^n \setminus \{N, S\}" /> は、立体射影で <InlineMath math="\mathbb{R}^n \setminus \{0\}" /> と同相である。<InlineMath math="n \geqq 2" /> のとき、<InlineMath math="\mathbb{R}^n \setminus \{0\}" /> は弧状連結である。実際、2 点 <InlineMath math="x, y" /> について、線分 <InlineMath math="[x, y]" /> が原点を通らなければそれが道であり、通るとき（<InlineMath math="y = -sx" />、<InlineMath math="s > 0" />）は、<InlineMath math="x" /> に直交する単位ベクトル <InlineMath math="z" /> をとって、折れ線 <InlineMath math="x \to z \to y" /> を用いればよい（<InlineMath math="n \geqq 2" /> であるから <InlineMath math="z" /> がとれる）。<InlineMath math="S^n = U \cup V" /> も弧状連結である。</p>
                <p className="mt-4">したがって Theorem 4.2-1 により、<InlineMath math="\pi_1(S^n)" /> は、自明群どうしの融合積と同型で、Example 4.1-4 により自明群である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.1-2 (球面の基本群の比較)">
                <p><InlineMath math="\pi_1(S^1) \cong \mathbb{Z}" /> であるが、<InlineMath math="n \geqq 2" /> では <InlineMath math="\pi_1(S^n) = 1" /> である。したがって、<InlineMath math="S^1" /> と <InlineMath math="S^n" />（<InlineMath math="n \geqq 2" />）は、ホモトピー同値でなく（Corollary 2.3-1）、特に同相でない。また、<InlineMath math="S^2" /> と <InlineMath math="S^3" /> の基本群は等しいが、これだけでは両者を区別できない。区別するには、ホモロジー群（代数的トポロジー）を用いる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ユークリッド空間の次元の不変性</h2>

            <p className="leading-relaxed">
                基本群の応用として、<InlineMath math="\mathbb{R}^2" /> と <InlineMath math="\mathbb{R}^n" /> が同相でないことを示します。同相写像は、1 点を除いた空間の同相も導きます。1 点を除いた空間の基本群が異なれば、同相でないことがわかります。
            </p>

            <ContentBox type="theorem" title={<span>Theorem 5.1-2 (<InlineMath math="\mathbb{R}^2" /> と <InlineMath math="\mathbb{R}^n" /> は同相でない)</span>}>
                <p><InlineMath math="n \geqq 3" /> のとき、<InlineMath math="\mathbb{R}^2" /> と <InlineMath math="\mathbb{R}^n" /> は同相でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>同相写像 <InlineMath math="h : \mathbb{R}^2 \to \mathbb{R}^n" /> が存在したと仮定する。<InlineMath math="p = h(0)" /> とおくと、<InlineMath math="h" /> の制限は、同相写像 <InlineMath math="\mathbb{R}^2 \setminus \{0\} \to \mathbb{R}^n \setminus \{p\}" /> を与える。平行移動により <InlineMath math="\mathbb{R}^n \setminus \{p\} \cong \mathbb{R}^n \setminus \{0\}" /> である。</p>
                <p className="mt-4">同相写像は基本群の同型を導く（Corollary 2.3-1）から、Example 5.1-1 と Lemma 5.1-1 により、</p>
                <BlockMath math="\mathbb{Z} \cong \pi_1(\mathbb{R}^2 \setminus \{0\}) \cong \pi_1(\mathbb{R}^n \setminus \{0\}) \cong \pi_1(S^{n-1})" />
                <p><InlineMath math="n \geqq 3" /> では <InlineMath math="n - 1 \geqq 2" /> であるから、Theorem 5.1-1 により右辺は自明群である。<InlineMath math="\mathbb{Z}" /> は自明群と同型でないから、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.1-3 (次元の不変性の例)">
                <p><InlineMath math="\mathbb{R}" /> と <InlineMath math="\mathbb{R}^2" /> が同相でないことは、1 点を除くと、前者が 2 つの連結成分に分かれ、後者は弧状連結のままであることからわかる。Theorem 5.1-2 は、これを <InlineMath math="\mathbb{R}^2" /> と <InlineMath math="\mathbb{R}^n" />（<InlineMath math="n \geqq 3" />）に拡張したものである。一般の <InlineMath math="\mathbb{R}^m \cong \mathbb{R}^n \Rightarrow m = n" />（領域の不変性）には、高次のホモロジー群が必要となる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="基本群で区別できないこと">
                <p>Theorem 5.1-2 の証明では、1 点を除いた空間の基本群が決め手でした。<InlineMath math="\mathbb{R}^3" /> と <InlineMath math="\mathbb{R}^4" /> のように、1 点を除いても基本群がともに自明となるものは、この方法では区別できません。これらを区別するには、高次ホモトピー群 <InlineMath math="\pi_n" /> やホモロジー群が必要になります（<InlineMath math="\pi_n(S^n) \cong \mathbb{Z}" />、<InlineMath math="n \geqq 2" />）。基本群は、「1 次元の穴」を検出する不変量であると言えます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「高次元球面の基本群」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §5.2 では「トーラスと射影空間」を扱います。
            </p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>原点を除いた <InlineMath math="\mathbb{R}^n" /> は <InlineMath math="S^{n-1}" /> とホモトピー同値である（Lemma 5.1-1）。</li>
                    <li><InlineMath math="n \geqq 2" /> のとき、<InlineMath math="S^n" /> は単連結である（Theorem 5.1-1）。証明は、北極と南極を除いた 2 つの開集合にファン・カンペンの定理を適用する。</li>
                    <li><InlineMath math="n \geqq 3" /> のとき、<InlineMath math="\mathbb{R}^2" /> と <InlineMath math="\mathbb{R}^n" /> は同相でない（Theorem 5.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
