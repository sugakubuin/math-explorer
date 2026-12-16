import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HomeomorphismDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                幾何学の世界において、2つの図形が「本質的に同じ」であるとはどういうことでしょうか。
                ユークリッド幾何学では、平行移動や回転で重なる「合同」がその基準でした。
                位相幾何学（トポロジー）では、これをさらに広げ、「連続的に変形して重ねられる」ものを同じとみなします。
                この「同じ」という概念を厳密に定義したものが、<strong>同相写像</strong>です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">同相写像の定義</h2>

            <p>
                2つの位相空間が位相的に区別がつかないとき、それらは「同相である」と言います。
            </p>

            <ContentBox type="definition" title="Definition 4.1-1 (同相写像・同相)">
                <p>2つの位相空間 <InlineMath math="X, Y" /> の間の写像 <InlineMath math="f: X \to Y" /> が <b>同相写像（homeomorphism）</b> であるとは、次の3条件を満たすことをいう。</p>
                <p className="mt-2">(1) <InlineMath math="f" /> は全単射である。</p>
                <p className="mt-2">(2) <InlineMath math="f" /> は連続である。</p>
                <p className="mt-2">(3) 逆写像 <InlineMath math="f^{-1}: Y \to X" /> も連続である。</p>
                <p className="mt-2">また、<InlineMath math="X" /> から <InlineMath math="Y" /> への同相写像が存在するとき、<InlineMath math="X" /> と <InlineMath math="Y" /> は <b>同相（homeomorphic）</b> であるといい、<InlineMath math="X \cong Y" /> と表す。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (基本的な同相写像)">
                <p>実数直線 <InlineMath math="\mathbb{R}" /> において、次の写像は同相写像である。</p>
                <p className="mt-2">(1) 平行移動 <InlineMath math="f(x) = x + a" />（<InlineMath math="a" /> は定数）。逆写像は <InlineMath math="f^{-1}(y) = y - a" /> であり、ともに連続である。</p>
                <p className="mt-2">(2) 定数倍 <InlineMath math="f(x) = cx" />（<InlineMath math="c \neq 0" />）。逆写像は <InlineMath math="f^{-1}(y) = y/c" /> であり、ともに連続である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">同相写像の性質</h2>

            <p>
                「同相である」という関係は、集合における「対等（濃度が同じ）」と同様に、代数的な同値関係の性質を持っています。
            </p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (同相関係は同値関係)">
                <p>位相空間の間の「同相である」という関係 <InlineMath math="\cong" /> は、次の同値関係の3条件を満たす。</p>
                <p className="mt-2">(1) 反射律：<InlineMath math="X \cong X" /></p>
                <p className="mt-2">(2) 対称律：<InlineMath math="X \cong Y" /> ならば <InlineMath math="Y \cong X" /></p>
                <p className="mt-2">(3) 推移律：<InlineMath math="X \cong Y" /> かつ <InlineMath math="Y \cong Z" /> ならば <InlineMath math="X \cong Z" /></p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 恒等写像 <InlineMath math="\mathrm{id}_X: X \to X" /> は全単射であり、それ自身も逆写像（自身）も連続であるから、同相写像である。</p>
                <p className="mt-2">(2) <InlineMath math="f: X \to Y" /> を同相写像とする。逆写像 <InlineMath math="f^{-1}: Y \to X" /> は全単射であり、定義の (3) より連続である。また <InlineMath math="f^{-1}" /> の逆写像は <InlineMath math="(f^{-1})^{-1} = f" /> であり、これは連続である。よって <InlineMath math="f^{-1}" /> は同相写像であり、<InlineMath math="Y \cong X" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="f: X \to Y" /> と <InlineMath math="g: Y \to Z" /> を同相写像とする。合成 <InlineMath math="g \circ f" /> は全単射であり、連続写像の合成として連続である（Proposition 3.3-1）。逆写像 <InlineMath math="(g \circ f)^{-1} = f^{-1} \circ g^{-1}" /> も、連続写像の合成として連続である。よって <InlineMath math="g \circ f" /> は同相写像であり、<InlineMath math="X \cong Z" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">開写像・閉写像による特徴づけ</h2>

            <p>
                全単射かつ連続な写像が同相写像であるための条件は、像の開集合・閉集合の言葉で述べることができます。
            </p>

            <ContentBox type="definition" title="Definition 4.1-2 (開写像・閉写像)">
                <p>位相空間の間の写像 <InlineMath math="f: X \to Y" /> について、次のように定める。</p>
                <p className="mt-2">(1) <InlineMath math="X" /> の任意の開集合 <InlineMath math="U" /> に対して <InlineMath math="f(U)" /> が <InlineMath math="Y" /> の開集合であるとき、<InlineMath math="f" /> を <b>開写像（open map）</b> という。</p>
                <p className="mt-2">(2) <InlineMath math="X" /> の任意の閉集合 <InlineMath math="F" /> に対して <InlineMath math="f(F)" /> が <InlineMath math="Y" /> の閉集合であるとき、<InlineMath math="f" /> を <b>閉写像（closed map）</b> という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-2 (開写像であるが閉写像でない写像)">
                <p><InlineMath math="p_1: \mathbb{R}^2 \to \mathbb{R}" />、<InlineMath math="p_1(x, y) = x" /> は開写像である。<InlineMath math="U \subset \mathbb{R}^2" /> を開集合とし <InlineMath math="(x, y) \in U" /> とすると、<InlineMath math="(x - \varepsilon, x + \varepsilon) \times (y - \varepsilon, y + \varepsilon) \subset U" /> となる <InlineMath math="\varepsilon > 0" /> があり、<InlineMath math="p_1(U) \supset (x - \varepsilon, x + \varepsilon)" /> であるから、<InlineMath math="p_1(U)" /> は開集合である。</p>
                <p className="mt-2">しかし <InlineMath math="p_1" /> は閉写像でない。<InlineMath math="F = \{ (x, y) \mid xy = 1 \}" /> は <InlineMath math="\mathbb{R}^2" /> の閉集合であるが、<InlineMath math="p_1(F) = \mathbb{R} \setminus \{0\}" /> は閉集合でない。</p>
            </ContentBox>


            <p>
                連続な全単射が、いつ同相写像になるかを調べます。
            </p>
            <ContentBox type="proposition" title="Proposition 4.1-2 (連続な全単射が同相写像となる条件)">
                <p>位相空間の間の連続な全単射 <InlineMath math="f: X \to Y" /> について、次の3条件は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="f" /> は同相写像である。</p>
                <p className="mt-2">(2) <InlineMath math="f" /> は開写像である。</p>
                <p className="mt-2">(3) <InlineMath math="f" /> は閉写像である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> は全単射であるから、<InlineMath math="X" /> の部分集合 <InlineMath math="A" /> について、逆写像 <InlineMath math="f^{-1}" /> による <InlineMath math="A" /> の逆像は <InlineMath math="(f^{-1})^{-1}(A) = f(A)" /> である。</p>
                <p className="mt-2">(1) <InlineMath math="\iff" /> (2)：<InlineMath math="f^{-1}" /> が連続であることは、<InlineMath math="X" /> の任意の開集合 <InlineMath math="U" /> について <InlineMath math="(f^{-1})^{-1}(U) = f(U)" /> が <InlineMath math="Y" /> の開集合であること、すなわち <InlineMath math="f" /> が開写像であることと同値である。</p>
                <p className="mt-2">(1) <InlineMath math="\iff" /> (3)：Theorem 3.2-1 (2) より、<InlineMath math="f^{-1}" /> が連続であることは、<InlineMath math="X" /> の任意の閉集合 <InlineMath math="F" /> について <InlineMath math="(f^{-1})^{-1}(F) = f(F)" /> が閉集合であること、すなわち <InlineMath math="f" /> が閉写像であることと同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                逆写像が連続でない場合があることを、具体例で確かめます。
            </p>
            <ContentBox type="example" title="Example 4.1-3 (連続な全単射だが同相写像でない例)">
                <p><InlineMath math="f: [0, 2\pi) \to S^1" />、<InlineMath math="f(t) = (\cos t, \sin t)" /> は連続な全単射である。しかし開写像でない。<InlineMath math="[0, \pi)" /> は <InlineMath math="[0, 2\pi)" /> の開集合であるが、その像 <InlineMath math="f([0, \pi))" /> は点 <InlineMath math="(1, 0)" /> を含む上半円であり、<InlineMath math="S^1" /> の開集合でない。実際、<InlineMath math="(1, 0)" /> の <InlineMath math="S^1" /> における任意の近傍は、<InlineMath math="t" /> が <InlineMath math="2\pi" /> に十分近い点 <InlineMath math="f(t)" /> を含むが、そのような点は <InlineMath math="f([0, \pi))" /> に属さない。したがって Proposition 4.1-2 より、<InlineMath math="f" /> は同相写像でない。</p>
            </ContentBox>



            <p>
                同相写像の定義に、逆写像の連続性が含まれている理由を整理します。
            </p>
            <ContentBox type="remark" title="なぜ逆写像の連続性が必要か？">
                <p>同相写像の定義で、全単射かつ連続であることに加えて、逆写像の連続性まで要求する理由を考えてみましょう。連続な全単射は、一方の空間を他方の空間に重ねる写像ですが、円周を「ちぎって」線分にするような、切り貼りを伴う対応も含んでしまいます（Example 4.1-3）。逆写像の連続性は、こうした切り貼りを排除する条件であり、同相写像は「切ったり貼ったり」を許さない、真に可逆な連続変形を表しています。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節で扱った「同相写像の定義」の内容を、次にまとめます。続く §4.2 では「同相の例」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>同相写像</strong>は、連続かつ逆も連続な全単射であり、「トポロジーにおける等号」を与える。</li>
                    <li>全単射連続であっても逆が連続とは限らないことに注意が必要である。</li>
                    <li>「同相である」という関係は同値関係であり、位相空間を分類する基準となる。</li>
                    <li>全単射連続な写像が同相写像であることは、開写像（または閉写像）であることと同値である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
