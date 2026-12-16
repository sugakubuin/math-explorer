import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ConnectednessProperties() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                連結性は、連続写像によって保たれる「位相的不変量」の一つです。
                この性質により、「連結な空間の上に構築された像は、やはり連結である」という基本的な事実が導かれ、
                多変数関数の解析や多様体の理論において強力な武器となります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連結性の保存</h2>

            <p>
                まず、連続写像が空間の「塊としての性質」を壊さないことを見ていきましょう。
            </p>

            <ContentBox type="theorem" title="Theorem 8.2-1 (連結像の保存)">
                <p>
                    <InlineMath math="f: X \to Y" /> を連続写像とする。
                    <InlineMath math="X" /> が連結ならば、その像 <InlineMath math="f(X) \subset Y" /> も（部分空間として）連結である。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    像 <InlineMath math="f(X)" /> が非連結であると仮定し、矛盾を導く（背理法）。
                    <InlineMath math="f(X)" /> の分割を <InlineMath math="(U, V)" /> とすると、
                    <InlineMath math="U, V" /> は <InlineMath math="f(X)" /> における空でない開集合であり、
                    <InlineMath math="f(X) = U \cup V, U \cap V = \emptyset" /> を満たす。
                </p>
                <p className="mt-4">
                    写像 <InlineMath math="f" /> の連続性の定義より、原像 <InlineMath math="A = f^{-1}(U)" /> と <InlineMath math="B = f^{-1}(V)" /> は <InlineMath math="X" /> の開集合である。
                </p>
                <ul className="list-disc list-inside space-y-2 mt-2 ml-4">
                    <li><InlineMath math="A \cup B = f^{-1}(U \cup V) = f^{-1}(f(X)) = X" /></li>
                    <li><InlineMath math="A \cap B = f^{-1}(U \cap V) = f^{-1}(\emptyset) = \emptyset" /></li>
                    <li><InlineMath math="U, V" /> が空でないことから、 <InlineMath math="A, B" /> も空でない。</li>
                </ul>
                <p className="mt-4">
                    これは、 <InlineMath math="(A, B)" /> が <InlineMath math="X" /> の分割であることを意味し、 <InlineMath math="X" /> が連結であるという仮定に矛盾する。
                    よって、像 <InlineMath math="f(X)" /> は連結でなければならない。
                    <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                </p>
            </ContentBox>

            <p>
                この定理は、連結な空間を「ちぎることなく」変形させる連続写像が、その連結性を維持することを保証しています。簡単な例で確かめてみましょう。
            </p>

            <ContentBox type="example" title="Example 8.2-1 (円周の連結性)">
                <p><InlineMath math="f: [0, 1] \to S^1" />、<InlineMath math="f(t) = (\cos 2\pi t, \sin 2\pi t)" /> は連続な全射であり、<InlineMath math="[0, 1]" /> は連結である（Theorem 8.1-1）。したがって Theorem 8.2-1 より、円周 <InlineMath math="S^1" /> は連結である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">中間値定理の位相的一般化</h2>

            <p>
                上の定理を実数値関数に適用すると、微積分学で馴染み深い「中間値の定理」が位相空間の言葉で得られます。
            </p>

            <ContentBox type="corollary" title="Corollary 8.2-1 (中間値の定理の一般化)">
                <p>
                    連結空間 <InlineMath math="X" /> から実数直線 <InlineMath math="\mathbb{R}" /> への連続関数 <InlineMath math="f: X \to \mathbb{R}" /> に対して、
                    その像 <InlineMath math="f(X)" /> は <InlineMath math="\mathbb{R}" /> の区間となる。
                </p>
                <p className="mt-4">
                    特に、任意の <InlineMath math="x_1, x_2 \in X" /> と、<InlineMath math="f(x_1)" /> と <InlineMath math="f(x_2)" /> の間にある任意の実数 <InlineMath math="c" /> に対して、
                    <InlineMath math="f(x) = c" /> を満たす <InlineMath math="x \in X" /> が存在する。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f(X)" /> は連結であるから（Theorem 8.2-1）、Theorem 8.1-1 より <InlineMath math="\mathbb{R}" /> の区間である。<InlineMath math="f(x_1) < c < f(x_2)" />（または <InlineMath math="f(x_2) < c < f(x_1)" />）ならば、区間の定義より <InlineMath math="c \in f(X)" /> であり、<InlineMath math="f(x) = c" /> となる <InlineMath math="x \in X" /> が存在する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="mt-4">
                以下の例で、この一般化がどのように役立つかを確認しましょう。
            </p>

            <ContentBox type="example" title="Example 8.2-2 (不動点の存在)">
                <p>
                    閉区間 <InlineMath math="[0, 1]" /> から自分自身への連続関数 <InlineMath math="f: [0, 1] \to [0, 1]" /> を考える。
                    このとき、 <InlineMath math="f(c) = c" /> を満たす点 <InlineMath math="c \in [0, 1]" /> （不動点）が少なくとも1つ存在することを示す。
                </p>
                <p className="mt-2">
                    補助関数 <InlineMath math="g(x) = f(x) - x" /> を定義する。
                    <InlineMath math="g(0) = f(0) - 0 \geq 0" /> であり、<InlineMath math="g(1) = f(1) - 1 \leq 0" /> である。
                    <InlineMath math="[0, 1]" /> は連結であり、 <InlineMath math="g" /> も連続であるから、中間値の定理より <InlineMath math="g(c) = 0" /> となる <InlineMath math="c \in [0, 1]" /> が存在する。
                    これは <InlineMath math="f(c) = c" /> を意味する。
                </p>
            </ContentBox>

            <p>
                連結性は同相写像でも保たれるので、位相的不変量として空間の区別に使えます。
            </p>

            <ContentBox type="proposition" title="Proposition 8.2-1 (連結性は位相的不変量)">
                <p><InlineMath math="X" /> と <InlineMath math="Y" /> が同相であるとき、<InlineMath math="X" /> が連結であることと <InlineMath math="Y" /> が連結であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f: X \to Y" /> を同相写像とする。<InlineMath math="X" /> が連結ならば、Theorem 8.2-1 より <InlineMath math="f(X) = Y" /> は連結である。<InlineMath math="Y" /> が連結ならば、同相写像 <InlineMath math="f^{-1}: Y \to X" /> に同じ議論を適用して <InlineMath math="X" /> は連結である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                連結性を使うと、直線と円周が同相でないことを示せます。
            </p>
            <ContentBox type="example" title="Example 8.2-3 (直線と円周は同相でない)">
                <p><InlineMath math="\mathbb{R}" /> と <InlineMath math="S^1" /> は同相でない。同相写像 <InlineMath math="h: \mathbb{R} \to S^1" /> があったとする。<InlineMath math="h" /> を <InlineMath math="\mathbb{R} \setminus \{0\}" /> に制限すると、<InlineMath math="\mathbb{R} \setminus \{0\}" /> から <InlineMath math="S^1 \setminus \{h(0)\}" /> への同相写像が得られる（全単射で、<InlineMath math="h" /> も <InlineMath math="h^{-1}" /> も連続であり、制限は連続である）。しかし <InlineMath math="\mathbb{R} \setminus \{0\} = (-\infty, 0) \cup (0, \infty)" /> は連結でない。一方、<InlineMath math="S^1 \setminus \{p\}" /> は、円周を回転して <InlineMath math="p = (1, 0)" /> としてよく、開区間 <InlineMath math="(0, 1)" /> の連続像 <InlineMath math="\{ (\cos 2\pi t, \sin 2\pi t) \mid 0 < t < 1 \}" /> であるから連結である（Theorem 8.2-1）。Proposition 8.2-1 により、これは矛盾である。同様に <InlineMath math="[0, 1]" /> と <InlineMath math="S^1" /> も同相でない（<InlineMath math="[0, 1]" /> から内点を除くと連結でなくなる）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">積空間の連結性</h2>

            <p>
                連結性は、§5.2 で構成した積空間にも引き継がれます。証明では、積空間を「十字形」の連結集合の和集合として表し、Proposition 8.1-2 (1) を用います。
            </p>

            <ContentBox type="proposition" title="Proposition 8.2-2 (積空間の連結性)">
                <p>
                    位相空間 <InlineMath math="X, Y" /> が連結であれば、その積空間 <InlineMath math="X \times Y" /> も連結である。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X" /> または <InlineMath math="Y" /> が空ならば <InlineMath math="X \times Y = \emptyset" /> は連結であるから、どちらも空でないとし、点 <InlineMath math="(x_0, y_0) \in X \times Y" /> を固定する。<InlineMath math="x \in X" /> について、写像 <InlineMath math="Y \to X \times Y" />、<InlineMath math="y \mapsto (x, y)" /> は、各成分が連続であるから Theorem 5.2-1 より連続である。その像 <InlineMath math="\{x\} \times Y" /> は、Theorem 8.2-1 より連結である。同様に <InlineMath math="X \times \{y_0\}" /> も連結である。</p>
                <p className="mt-2">集合 <InlineMath math="C_x = (X \times \{y_0\}) \cup (\{x\} \times Y)" /> は、2つの連結集合が共通点 <InlineMath math="(x, y_0)" /> をもつので、Proposition 8.1-2 (1) より連結である。すべての <InlineMath math="C_x" /> は共通点 <InlineMath math="(x_0, y_0)" /> を含み、<InlineMath math="\displaystyle X \times Y = \bigcup_{x \in X} C_x" /> であるから、再び Proposition 8.1-2 (1) より <InlineMath math="X \times Y" /> は連結である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                連結性が積で保たれることから、ユークリッド空間の連結性が従います。
            </p>
            <ContentBox type="example" title="Example 8.2-4 (ユークリッド空間の連結性)">
                <p><InlineMath math="\mathbb{R}" /> は連結である（Theorem 8.1-1）。Proposition 8.2-2 より <InlineMath math="\mathbb{R}^2 = \mathbb{R} \times \mathbb{R}" /> は連結であり、<InlineMath math="\mathbb{R}^n = \mathbb{R}^{n-1} \times \mathbb{R}" /> と帰納法により <InlineMath math="\mathbb{R}^n" /> も連結である。同様に、閉区間の積 <InlineMath math="[0, 1]^n" /> も連結である。</p>
            </ContentBox>



            <p>
                連結性を、部分集合に対して考えるときの注意点を整理します。
            </p>
            <ContentBox type="remark" title="部分集合の連結性">
                <p>部分集合が連結であるかどうかは、その部分集合に相対位相を入れた空間の連結性として定義されます。したがって、<InlineMath math="\mathbb{R}^2" /> の部分集合が連結であるかどうかは、<InlineMath math="\mathbb{R}^2" /> の開集合ではなく、その部分集合自身の位相だけで決まります。連結像の保存定理により、連続写像による像の連結性は、もとの空間の連結性から制御できます。これは、図形を連続的に動かしても「ひと塊であること」が保たれるという、直観的な事実の厳密な表現です。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上で「連続写像と連結性」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §8.3 では「弧状連結と連結の関係」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§8.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>連結像の保存</strong>：連結空間を連続的に移した像は必ず連結になる。</li>
                    <li><strong>中間値の定理</strong>：微積分の基本的な定理は、連結性が連続写像で保たれることの帰結である。</li>
                    <li><strong>応用</strong>：不動点の存在証明など、存在を保証する強力な道具となる。</li>
                    <li>連結性は位相的不変量であり、点を取り除いたときの連結性の変化により空間を区別できる。</li>
                    <li>連結空間の積は連結であり、特に <InlineMath math="\mathbb{R}^n" /> は連結である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
