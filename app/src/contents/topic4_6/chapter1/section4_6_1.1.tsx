import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_1_2 } from '../figures/Figures';

export default function TopologicalManifolds() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">地球の表面は球面ですが、身の回りの狭い範囲は平面の地図で表せます。このように「局所的にはユークリッド空間と同じ」図形を、まとめて扱うための概念が多様体です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">多様体を考える動機は、曲がった空間の上でも微分や積分をしたいという点にあります。球面全体を1つの座標で表すことはできませんが、小さな部分ごとなら表せます。この事情を定義に取り込みます。</p>
            <p className="leading-relaxed">たとえば球面は、2枚の地図で覆うことができます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">位相多様体の3条件</h2>
            <p className="leading-relaxed">微積分は <InlineMath math="\mathbb{R}^n" /> の開集合の上で組み立てられています。各点の近くが <InlineMath math="\mathbb{R}^n" /> の開集合と同じ形をしていれば、局所的にはその道具を持ち込めるはずです。</p>

            <ContentBox type="definition" title="Definition 1.1-1 (位相多様体)">
                <p>位相空間 <InlineMath math="M" /> が次の3条件を満たすとき、<InlineMath math="M" /> を <InlineMath math="n" /> 次元の<b>位相多様体（topological manifold）</b>という。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="M" /> はハウスドルフ空間である。</li>
                    <li><InlineMath math="M" /> は第二可算公理を満たす。</li>
                    <li><InlineMath math="M" /> の各点は、<InlineMath math="\mathbb{R}^n" /> の開集合と同相な開近傍をもつ（局所ユークリッド性）。</li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (開集合と円周)">
                <p><InlineMath math="\mathbb{R}^n" /> の開集合は <InlineMath math="n" /> 次元位相多様体である。円周 <InlineMath math="S^1 = \{x^2 + y^2 = 1\}" /> は、<InlineMath math="y > 0" /> の部分が <InlineMath math="x" /> 座標によって開区間 <InlineMath math="(-1,1)" /> と同相になる。<InlineMath math="y < 0" />、<InlineMath math="x > 0" />、<InlineMath math="x < 0" /> の部分も同様なので、<InlineMath math="S^1" /> は1次元位相多様体である。</p>
            </ContentBox>
            <p className="leading-relaxed">3条件は、どれも外すことができません。局所ユークリッド性があっても、残りの2つは自動的には従わないからです。</p>

            <ContentBox type="example" title="Example 1.1-2 (原点が2つある直線)">
                <p>2本の直線 <InlineMath math="\mathbb{R} \times \{0\}" /> と <InlineMath math="\mathbb{R} \times \{1\}" /> で、<InlineMath math="x \ne 0" /> の点 <InlineMath math="(x,0)" /> と <InlineMath math="(x,1)" /> を同一視した商空間を考える。各点は直線の開区間と同相な近傍をもち、第二可算である。しかし2つの原点の近傍はつねに交わるので、ハウスドルフでない。</p>
            </ContentBox>

            <Figure label="Figure 1.1-1" caption={<>原点が2つある直線。</>}>
                <Fig1_1_2 />
            </Figure>

            <p className="leading-relaxed">つぎに、2つの直線が交わる例を見ます。</p>

            <ContentBox type="example" title="Example 1.1-3 (交差する2直線)">
                <p>座標軸の和集合 <InlineMath math="\{xy = 0\}" /> は、原点で局所ユークリッドでない。原点の連結な近傍から原点を除くと4個の連結成分に分かれるが、<InlineMath math="\mathbb{R}" /> の区間から1点を除いても2個、<InlineMath math="\mathbb{R}^n" />（<InlineMath math="n \ge 2" />）の開球から1点を除くと1個にしかならないからである。</p>
            </ContentBox>
            <p className="leading-relaxed">ハウスドルフ性は極限の一意性を、第二可算性は「大きすぎない」ことを保証します。第二可算性は §1.5 の1の分割で本質的に使います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">定義の局所ユークリッド性が図形の局所的な形を指定し、残りの2つは全体としての病的な振る舞いを排除します。以下で出てくる例は、どの条件が何を防いでいるかを確かめるためのものです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">位相的な基本性質</h2>
            <p className="leading-relaxed">局所ユークリッド性から、<InlineMath math="\mathbb{R}^n" /> のよい性質が引き継がれます。</p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (局所的な性質)">
                <p>位相多様体は局所コンパクトかつ局所弧状連結である。また、位相多様体が連結ならば弧状連結である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>点 <InlineMath math="p" /> の開近傍 <InlineMath math="U" /> と同相写像 <InlineMath math="\varphi : U \to \varphi(U) \subset \mathbb{R}^n" /> をとる。<InlineMath math="\varphi(p)" /> を中心とする小さい閉球は <InlineMath math="\varphi(U)" /> に含まれ、その逆像は <InlineMath math="p" /> のコンパクトな近傍である。小さい開球の逆像は <InlineMath math="p" /> の弧状連結な近傍で、任意の近傍の中にとれる。次に <InlineMath math="M" /> を連結とし、<InlineMath math="p" /> と道で結べる点の全体を <InlineMath math="A" /> とする。局所弧状連結性より <InlineMath math="A" /> も <InlineMath math="M \setminus A" /> も開集合なので、<InlineMath math="A = M" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">開集合と直積をとる操作で、多様体は多様体のままです。</p>

            <ContentBox type="proposition" title="Proposition 1.1-2 (開集合と直積)">
                <p>(1) <InlineMath math="n" /> 次元位相多様体の開集合は、<InlineMath math="n" /> 次元位相多様体である。</p>
                <p>(2) <InlineMath math="m" /> 次元位相多様体 <InlineMath math="M" /> と <InlineMath math="n" /> 次元位相多様体 <InlineMath math="N" /> の直積 <InlineMath math="M \times N" /> は、<InlineMath math="m+n" /> 次元位相多様体である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) ハウスドルフ性と第二可算性は部分空間に遺伝する。局所ユークリッド性は、近傍を開集合との共通部分に縮めればよい。(2) ハウスドルフ性と第二可算性は有限個の直積で保たれる。<InlineMath math="p" /> の近傍 <InlineMath math="U \cong \varphi(U)" /> と <InlineMath math="q" /> の近傍 <InlineMath math="V \cong \psi(V)" /> に対し、<InlineMath math="\varphi \times \psi" /> は <InlineMath math="U \times V" /> から <InlineMath math="\mathbb{R}^{m+n}" /> の開集合への同相写像である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="次元は定まるのか">
                <p>同じ空間が、<InlineMath math="m \ne n" /> について <InlineMath math="m" /> 次元かつ <InlineMath math="n" /> 次元の多様体になることはありません。位相多様体でのこの事実（次元の位相不変性）の証明には、代数的トポロジーで学ぶホモロジーなどの道具が必要です。本科目で扱う滑らかな多様体については、微分を使って §1.3 で簡単に確かめられます。</p>
            </ContentBox>
            <p className="leading-relaxed">この段階では、まだ微分はできません。位相多様体には、連続という概念しかないからです。次節以降で、座標を使って滑らかさを定める方法を整えます。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>位相多様体は、ハウスドルフ性・第二可算性・局所ユークリッド性をもつ空間である（Definition 1.1-1）。</li>
                    <li>局所コンパクトかつ局所弧状連結である（Proposition 1.1-1）。</li>
                    <li>開集合と有限個の直積は、再び位相多様体である（Proposition 1.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
