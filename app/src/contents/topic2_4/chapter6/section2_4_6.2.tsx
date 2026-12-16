import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_2_1 } from '../figures/Figures';

export default function ZornsLemma() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                選択公理そのものは「元を選ぶ」という素朴な主張ですが、それを順序集合の言葉に翻訳すると、極めて実用的で強力な定理へと姿を変えます。
                それが<strong>ツォルンの補題 (Zorn's Lemma)</strong> です。
                代数学や解析学における「存在証明」の多くは、この補題を抜きにしては語れません。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ツォルンの補題の主張</h2>

            <p>
                「極大元が存在すること」を示すための条件を、順序の言葉で記述します。
            </p>

            <ContentBox type="definition" title="Definition 6.2-1 (帰納的順序集合)">
                <p>
                    半順序集合 <InlineMath math="(P, \leq)" /> が次の条件を満たすとき、<strong>帰納的順序集合 (Inductively Ordered Set)</strong> であるという：
                    <br />
                    「<InlineMath math="P" /> の任意の<strong>全順序部分集合（鎖）</strong> <InlineMath math="C" /> が、<InlineMath math="P" /> 内に上界を持つ。」
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-1 (帰納的順序集合の例と反例)">
                <p>空でない集合 <InlineMath math="X" /> のべき集合 <InlineMath math="(\mathcal{P}(X), \subset)" /> は帰納的である。実際、鎖 <InlineMath math="\mathcal{C}" /> の和集合 <InlineMath math="\bigcup \mathcal{C}" /> は <InlineMath math="X" /> の部分集合であり、<InlineMath math="\mathcal{C}" /> のすべての元を含むので上界である（空の鎖の上界は <InlineMath math="\emptyset" /> である）。</p>
                <p className="mt-2">一方、<InlineMath math="(\mathbb{N}, \le)" /> は帰納的でない。鎖 <InlineMath math="\mathbb{N}" /> 自身が上界をもたないからである。</p>
            </ContentBox>

            <p>
                帰納的順序集合の条件が分かったので、いよいよツォルンの補題を述べます。
            </p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (ツォルンの補題)">
                <p>
                    <InlineMath math="P" /> が空でない帰納的順序集合ならば、<InlineMath math="P" /> には少なくとも一つの<strong>極大元</strong>が存在する。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>整列定理（Theorem 6.3-1）を認めて証明する。<InlineMath math="P" /> の整列順序 <InlineMath math="\preceq" /> をとる。<InlineMath math="P" /> の元を <InlineMath math="\preceq" /> の順に調べ、それまでに選んだすべての元以上であるような元を順に選んでいき、選ばれた元の全体を <InlineMath math="C" /> とする。すなわち</p>
                <BlockMath math="C = \{ p \in P \mid p \ge q \ (\text{すべての } q \in C,\ q \prec p) \}" />
                <p className="mt-2">である（<InlineMath math="\prec" /> に関する超限再帰で定まる）。</p>
                <p className="mt-2"><InlineMath math="C" /> の任意の2元は、後に選ばれた方が先に選ばれた方以上であるから比較可能であり、<InlineMath math="C" /> は鎖である。<InlineMath math="P" /> は帰納的であるから、<InlineMath math="C" /> の上界 <InlineMath math="u \in P" /> が存在する。</p>
                <p className="mt-2"><InlineMath math="u" /> が極大元であることを示す。<InlineMath math="v > u" /> をみたす <InlineMath math="v \in P" /> が存在したとする。このとき、すべての <InlineMath math="c \in C" /> について <InlineMath math="v > u \ge c" /> であるから、<InlineMath math="v" /> を調べる段階で <InlineMath math="v" /> はそれまでに選ばれた元以上であり、<InlineMath math="v \in C" /> である。すると <InlineMath math="u" /> が <InlineMath math="C" /> の上界であることから <InlineMath math="v \le u" /> となり、<InlineMath math="v > u" /> に矛盾する。よって <InlineMath math="u" /> は極大元である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                ツォルンの補題が保証するのは極大元であり、最大元ではありません。有限の例で確認しましょう。
            </p>

            <ContentBox type="example" title="Example 6.2-2 (極大元が複数ある場合)">
                <BlockMath math="P = \{\emptyset, \{1\}, \{2\}, \{3\}, \{1, 2\}, \{1, 3\}, \{2, 3\}\}" />
                <p>を包含関係で考える（<InlineMath math="\{1, 2, 3\}" /> を除いたもの）。有限な空でない半順序集合は帰納的であるから、ツォルンの補題より極大元が存在する。実際、<InlineMath math="\{1, 2\}" />、<InlineMath math="\{1, 3\}" />、<InlineMath math="\{2, 3\}" /> の3つが極大元であり、最大元は存在しない。極大元は一意とは限らない。</p>
            </ContentBox>

            <Figure label="Figure 6.2-1" caption={<>Example 6.2-2 の半順序集合 <InlineMath math="P" />。線は下の集合が上の集合に含まれることを表し、赤で囲んだ3つが極大元である。</>}>
                <Fig6_2_1 />
            </Figure>

            <p>
                図で、どの赤い集合からも上へ伸びる線がないことが、極大元であることにあたります。3つの赤い集合のどれも、ほかの2つを含まないので、最大元にはなりません。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">「存在」を示すための最強の道具</h2>

            <p>
                ツォルンの補題は、「ある性質を満たす最大（極大）のものを探したいが、具体的にどう作ればよいか分からない」という場面で真価を発揮します。
            </p>

            <ContentBox type="proposition" title="Proposition 6.2-1 (ベクトル空間の基底の存在)">
                <p>体 <InlineMath math="K" /> 上の任意のベクトル空間 <InlineMath math="V" /> は基底をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="P" /> を <InlineMath math="V" /> の線形独立な部分集合全体とし、包含関係で順序づける。<InlineMath math="\emptyset \in P" /> であるから <InlineMath math="P" /> は空でない。</p>
                <p className="mt-2"><InlineMath math="P" /> は帰納的である。鎖 <InlineMath math="\mathcal{C} \subset P" /> に対し、<InlineMath math="U = \bigcup \mathcal{C}" /> は線形独立である。実際、<InlineMath math="U" /> の有限個の元 <InlineMath math="u_1, \dots, u_k" /> をとると、各 <InlineMath math="u_i" /> を含む <InlineMath math="\mathcal{C}" /> の元があり、鎖であるからその中の最大のものにすべて含まれ、線形独立である。したがって <InlineMath math="u_1, \dots, u_k" /> は線形独立である。<InlineMath math="U" /> は <InlineMath math="\mathcal{C}" /> の上界である。</p>
                <p className="mt-2">ツォルンの補題により、極大元 <InlineMath math="M \in P" /> が存在する。<InlineMath math="M" /> が <InlineMath math="V" /> を生成しないとすると、<InlineMath math="M" /> の張る部分空間に属さない <InlineMath math="v \in V" /> がある。このとき <InlineMath math="M \cup \{v\}" /> は線形独立であり、<InlineMath math="M" /> の極大性に反する。よって <InlineMath math="M" /> は <InlineMath math="V" /> を生成し、基底である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                基底が「極大な線形独立集合」であることを、具体的なベクトル空間で確認します。
            </p>

            <ContentBox type="example" title="Example 6.2-3 (基底の極大性)">
                <p><InlineMath math="V = \mathbb{R}^2" /> で <InlineMath math="M = \{(1, 0), (0, 1)\}" /> は線形独立であり、これに任意のベクトル <InlineMath math="(x, y)" /> を加えると <InlineMath math="(x, y) = x(1, 0) + y(0, 1)" /> より線形従属になる。したがって <InlineMath math="M" /> は極大な線形独立集合であり、基底である。<InlineMath math="\{(1, 0), (1, 1)\}" /> も同様に極大であり、極大元は一意とは限らない。</p>
                <p className="mt-2"><InlineMath math="\mathbb{R}" /> を <InlineMath math="\mathbb{Q}" /> 上のベクトル空間と見ても基底は存在するが、その具体的な姿は書き下せない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">選択公理との同値性</h2>
            <p>
                ツォルンの補題は、選択公理から導かれる単なる「一定理」ではありません。後に詳細に述べますが、実はZF公理系においてこれら二つは<strong>論理的に同値</strong>です。
                ここでは、ツォルンの補題を用いて選択公理（選択関数の存在）を証明する流れを見てみましょう。
            </p>

            <ContentBox type="proposition" title="Proposition 6.2-2 (ツォルンの補題から選択公理)">
                <p>ツォルンの補題を認めると、空でない集合の族 <InlineMath math="\{A_\alpha\}_{\alpha \in \Lambda}" /> に対して選択関数が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="P" /> を、<InlineMath math="\Lambda" /> の部分集合 <InlineMath math="S" /> とその上の選択関数 <InlineMath math="f \colon S \to \bigcup A_\alpha" /> の組 <InlineMath math="(S, f)" /> 全体とし、順序を</p>
                <BlockMath math="(S_1, f_1) \le (S_2, f_2) \iff S_1 \subset S_2 \text{ かつ } f_2|_{S_1} = f_1" />
                <p className="mt-2">で定める。ここで <InlineMath math="f_2|_{S_1}" /> は <InlineMath math="f_2" /> の <InlineMath math="S_1" /> への制限（Definition 2.1-5）である。<InlineMath math="(\emptyset, \emptyset) \in P" /> であるから <InlineMath math="P" /> は空でない。</p>
                <p className="mt-2"><InlineMath math="P" /> は帰納的である。鎖 <InlineMath math="\{(S_i, f_i)\}" /> に対し、<InlineMath math="\hat{S} = \bigcup S_i" /> とし、<InlineMath math="x \in S_i" /> のとき <InlineMath math="\hat{f}(x) = f_i(x)" /> と定める。鎖であるから <InlineMath math="f_i" /> の値は互いに矛盾せず、<InlineMath math="\hat{f}" /> は well-defined な選択関数であり、<InlineMath math="(\hat{S}, \hat{f})" /> は鎖の上界である。</p>
                <p className="mt-2">ツォルンの補題より極大元 <InlineMath math="(M, \Phi)" /> が存在する。<InlineMath math="M \ne \Lambda" /> とすると、<InlineMath math="\alpha \in \Lambda \setminus M" /> をとり、<InlineMath math="A_\alpha \ne \emptyset" /> より <InlineMath math="a \in A_\alpha" /> を1つ選んで <InlineMath math="\Phi" /> を <InlineMath math="M \cup \{\alpha\}" /> に <InlineMath math="\alpha \mapsto a" /> で延長できる。これは <InlineMath math="(M, \Phi)" /> の極大性に反する。したがって <InlineMath math="M = \Lambda" /> であり、<InlineMath math="\Phi" /> が求める選択関数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                証明で使った部分選択関数の延長の様子を、小さな例で見てみましょう。
            </p>

            <ContentBox type="example" title="Example 6.2-4 (延長の様子)">
                <p><InlineMath math="\Lambda = \{1, 2\}" />、<InlineMath math="A_1 = \{a, b\}" />、<InlineMath math="A_2 = \{c\}" /> のとき、</p>
                <BlockMath math="(\emptyset, \emptyset) \le (\{1\}, 1 \mapsto a) \le (\{1, 2\}, (1 \mapsto a, 2 \mapsto c))" />
                <p className="mt-2">は <InlineMath math="P" /> の鎖であり、最後の元が極大元である。部分選択関数が1ステップずつ延長されていく。</p>
            </ContentBox>

            <p>
                ツォルンの補題の力と、その代償について、次の備考で述べます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <ContentBox type="remark" title="ヒルベルトの嘆きとツォルンの魔法">
                <p>
                    ツォルンの補題は、「極大元の存在」を保証してくれますが、<strong>「それが具体的にどのような形をしているか」までは教えてくれません。</strong>
                    このため、存在することは分かっているのに具体例が一つも挙げられない、といった奇妙な状況（基底の存在など）がしばしば発生します。
                    まさに「魔法」のような強力さと、一抹の不透明さを併せ持つ道具なのです。
                </p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「ツォルンの補題」について見てきました。最後に、要点をまとめておきます。次の §6.3 では「整列定理」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>ツォルンの補題</strong>は、選択公理と論理的に同値な命題である。</li>
                    <li>任意の「鎖（全順序部分集合）」が上界を持つような半順序集合には、必ず<strong>極大元</strong>が存在する。</li>
                    <li>ベクトル空間の基底の存在や、可換環の極大イデアルの存在など、数学の広範な分野での存在証明に使用される。</li>
                    <li>存在そのものは確実だが、具体的に構成する方法は示されない「非構成的」な性質を持つ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
