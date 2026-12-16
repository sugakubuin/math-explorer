import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SecondCountability() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                第一可算公理が「点」の周りの性質であったのに対し、<strong>第二可算公理</strong>は「空間全体」を可算な開集合で把握できるという、より強力な条件です。
                この公理を満たす空間は、非常に風通しが良く、多くの好ましい性質を備えています。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">第二可算公理</h2>

            <p>
                開基（§1.3）として可算なものが取れるとき、その空間を第二可算空間と呼びます。
            </p>

            <ContentBox type="definition" title="Definition 2.6-1 (第二可算公理)">
                <p>
                    位相空間 <InlineMath math="X" /> が<strong>第二可算公理 (Second Axiom of Countability)</strong> を満たす（あるいは <strong>C2 空間</strong>である）とは、
                    <InlineMath math="X" /> が<strong>可算な開基</strong>を持つことをいう。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.6-1 (第二可算性の判定)">
                <p><InlineMath math="\mathbb{R}^n" /> は、有理点を中心とし有理数を半径とする開球の全体が可算な開基をなす（Example 1.3-5）ので、第二可算である。</p>
                <p className="mt-2">一方、非可算集合 <InlineMath math="X" /> に離散位相を入れた空間は第二可算でない。各点 <InlineMath math="x" /> に対して <InlineMath math="\{x\}" /> は開集合であり、<InlineMath math="\{x\}" /> を和集合として表せる開基の元は <InlineMath math="\{x\}" /> 自身に限られる。したがって開基は <InlineMath math="\{x\}" /> をすべて含まなければならず、非可算個の元が必要である。</p>
            </ContentBox>

            <p className="mt-4">
                ユークリッド空間 <InlineMath math="\mathbb{R}^n" /> において、有理数を中心とし半径が有理数である開球の全体を考えると、
                これは可算集合であり、かつ開基をなすため、ユークリッド空間は第二可算空間です。
            </p>

            <ContentBox type="definition" title="Definition 2.6-2 (リンデレーフ空間)">
                <p>位相空間 <InlineMath math="X" /> が <b>リンデレーフ空間（Lindelöf space）</b> であるとは、<InlineMath math="X" /> の任意の開被覆（開集合の族で <InlineMath math="X" /> を覆うもの）が、可算個の元からなる部分被覆をもつことをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.6-2 (リンデレーフ性の例)">
                <p><InlineMath math="\mathbb{R}" /> の通常の位相はリンデレーフである。たとえば開被覆 <InlineMath math="\{(-n, n) \mid n \in \mathbb{N}\}" /> は、そのまま可算である。また、区間の族 <InlineMath math="\{(x - 1, x + 1) \mid x \in \mathbb{R}\}" /> は非可算個であるが、整数 <InlineMath math="k" /> に対する <InlineMath math="(k - 1, k + 1)" /> の可算個だけで <InlineMath math="\mathbb{R}" /> を覆える。</p>
                <p className="mt-2">一方、非可算集合に離散位相を入れた空間はリンデレーフでない。1点集合の族 <InlineMath math="\{\{x\} \mid x \in X\}" /> は開被覆であるが、可算個の部分族では <InlineMath math="X" /> を覆えない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">可分性・リンデレーフ性との関係</h2>

            <p>
                第二可算性は、前節まで学んだいくつかの概念を強力に結びつけます。
            </p>

            <ContentBox type="theorem" title="Theorem 2.6-1 (C2 空間の諸性質)">
                <p>
                    位相空間 <InlineMath math="X" /> が第二可算空間であるとき、次のことが成り立つ：
                </p>
                <ol className="list-decimal list-inside space-y-4 mt-4 ml-4">
                    <li>
                        <InlineMath math="X" /> は第一可算空間である。 (C2 <InlineMath math="\implies" /> C1)
                    </li>
                    <li>
                        <InlineMath math="X" /> は可分空間である。 (C2 <InlineMath math="\implies" /> 可分)
                    </li>
                    <li>
                        任意個の開集合の和集合は、そのうちの可算個だけの和集合として書き直せる（<strong>リンデレーフの性質</strong>）。
                    </li>
                </ol>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathcal{B} = \{B_n\}_{n=1}^\infty" /> を可算な開基とする。</p>
                <p className="mt-2">(1) C2 <InlineMath math="\Rightarrow" /> C1：点 <InlineMath math="x \in X" /> に対して <InlineMath math="\mathcal{B}_x = \{ B \in \mathcal{B} \mid x \in B \}" /> とおく。これは可算集合 <InlineMath math="\mathcal{B}" /> の部分集合なので可算である。任意の近傍 <InlineMath math="V" /> に対し、<InlineMath math="x \in U \subset V" /> をみたす開集合 <InlineMath math="U" /> があり、<InlineMath math="U" /> は開基の元の和集合であるから、<InlineMath math="x \in B \subset U \subset V" /> をみたす <InlineMath math="B \in \mathcal{B}" /> がある。この <InlineMath math="B" /> は <InlineMath math="\mathcal{B}_x" /> の元である。よって <InlineMath math="\mathcal{B}_x" /> は <InlineMath math="x" /> の可算な近傍基であり、<InlineMath math="X" /> は C1 である。</p>
                <p className="mt-2">(2) C2 <InlineMath math="\Rightarrow" /> 可分：空でない各 <InlineMath math="B_n" /> から点 <InlineMath math="x_n \in B_n" /> を1つ選び、<InlineMath math="D = \{x_n\}" /> とおく。<InlineMath math="D" /> は可算である。空でない任意の開集合 <InlineMath math="U" /> は、開基の元の和集合であるから、<InlineMath math="B_n \subset U" /> をみたす空でない <InlineMath math="B_n" /> を含む。このとき <InlineMath math="x_n \in B_n \subset U" /> であるから <InlineMath math="D \cap U \neq \emptyset" /> である。Proposition 2.3-1 により <InlineMath math="D" /> は <InlineMath math="X" /> で稠密であり、<InlineMath math="X" /> は可分である。</p>
                <p className="mt-2">(3) C2 <InlineMath math="\Rightarrow" /> リンデレーフ：<InlineMath math="\{U_\alpha\}_{\alpha \in \Lambda}" /> を <InlineMath math="X" /> の開被覆とする。ある <InlineMath math="U_\alpha" /> に含まれるような <InlineMath math="B_n" /> の添字 <InlineMath math="n" /> の全体を <InlineMath math="N" /> とし、各 <InlineMath math="n \in N" /> に対して <InlineMath math="B_n \subset U_{\alpha_n}" /> をみたす <InlineMath math="\alpha_n" /> を1つ選ぶ。任意の <InlineMath math="x \in X" /> について、<InlineMath math="x \in U_\alpha" /> をみたす <InlineMath math="\alpha" /> があり、開基の性質から <InlineMath math="x \in B_n \subset U_\alpha" /> をみたす <InlineMath math="n" /> があるので <InlineMath math="n \in N" /> であり、<InlineMath math="x \in B_n \subset U_{\alpha_n}" /> となる。したがって <InlineMath math="\{U_{\alpha_n}\}_{n \in N}" /> は可算個の部分被覆である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">可算公理の包含関係</h2>

            <p>
                ここまで学んだ可算性に関する性質を整理すると、次のような階層構造が見えてきます。
            </p>

            <ContentBox type="remark" title="公理の強弱と反例">
                <p>一般に C2 <InlineMath math="\Rightarrow" /> C1 および C2 <InlineMath math="\Rightarrow" /> 可分 が成り立ちますが、逆は一般には成り立ちません。</p>
                <p className="mt-2">C1 でも C2 でない例：非可算集合に離散位相を入れた空間は第一可算ですが、第二可算ではありません（Example 2.6-1）。</p>
                <p className="mt-2">可分でも C2 でない例：ゾルゲンフライ直線（Example 1.3-2 の位相）は、有理数全体 <InlineMath math="\mathbb{Q}" /> が稠密で可分であり、各点 <InlineMath math="x" /> で <InlineMath math="\{[x, x + 1/n)\}" /> が近傍基となって第一可算ですが、第二可算ではありません。また、非可算集合に有限補位相を入れた空間は可分ですが、第一可算でもありません（Example 2.5-2）。</p>
                <p className="mt-2">ただし、距離空間においては、C2、可分、リンデレーフの 3 つがすべて同値になります（Theorem 9.4-1）。これが、実数や多変数の解析が扱いやすい理由の根源にあります。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「第二可算公理」について見てきました。最後に、要点をまとめておきます。次の第3章では「連続写像」を学びます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§2.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>第二可算空間 (C2)</strong> とは、可算な開基を持つ空間である。</li>
                    <li>第二可算性は第一可算性よりも、可分性よりも「強い」性質である。</li>
                    <li>第二可算空間では、どんな開被覆からも<strong>可算部分被覆</strong>を取り出せる（リンデレーフ）。</li>
                    <li>解析学の主な舞台であるユークリッド空間は第二可算空間の代表例である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
