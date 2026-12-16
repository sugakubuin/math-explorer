import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_4_1 } from '../figures/Figures';

export default function Section2_3_3_4() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                数列が収束しない（振動する）場合でも、その数列が「最終的にどの範囲にばらついているか」を評価したいことが多々あります。そのための道具が「上極限（limsup）」と「下極限（liminf）」です。実数の完備性（上限公理）により、有界な数列であれば<strong>振動していても必ず上極限と下極限を持ちます</strong>。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">上極限と下極限の定義</h2>

            <p>
                上極限は「波の山（最大値）が最終的などこに落ち着くか」、下極限は「波の谷（最小値）が最終的にどこに落ち着くか」を厳密に定めたものです。
            </p>

            <ContentBox type="definition" title="Definition 3.4-1 (上極限と下極限)">
                <p>
                    有界な実数列 <InlineMath math="\{a_n\}_{n=1}^\infty" /> を考える。
                    まず、第 <InlineMath math="k" /> 項以降の「上限」と「下限」を用いて新しい数列 <InlineMath math="\{M_k\}" />, <InlineMath math="\{m_k\}" /> を次のように定義する。
                </p>
                <BlockMath math="M_k = \sup_{n \ge k} a_n = \sup \{a_k, a_{k+1}, a_{k+2}, \dots\}" />
                <BlockMath math="m_k = \inf_{n \ge k} a_n = \inf \{a_k, a_{k+1}, a_{k+2}, \dots\}" />
                <p className="mt-2">
                    このとき、数列 <InlineMath math="\{M_k\}" /> は単調減少、<InlineMath math="\{m_k\}" /> は単調増加であり、いずれも有界であるため単調収束定理により極限を持つ。この極限をそれぞれ<strong>上極限（limit superior）</strong>、<strong>下極限（limit inferior）</strong>と呼ぶ。
                </p>
                <BlockMath math="\limsup_{n\to\infty} a_n = \varlimsup_{n\to\infty} a_n = \lim_{k\to\infty} M_k = \lim_{k\to\infty} \left( \sup_{n \ge k} a_n \right)" />
                <BlockMath math="\liminf_{n\to\infty} a_n = \varliminf_{n\to\infty} a_n = \lim_{k\to\infty} m_k = \lim_{k\to\infty} \left( \inf_{n \ge k} a_n \right)" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-1 (上極限・下極限の計算)">
                <p><InlineMath math="a_n = (-1)^n\left(1 + \dfrac{1}{n}\right)" /> について、偶数 <InlineMath math="n" /> では <InlineMath math="a_n = 1 + 1/n > 1" /> で減少し、奇数 <InlineMath math="n" /> では <InlineMath math="a_n = -(1 + 1/n) < -1" /> で増加する。<InlineMath math="k" /> 以降の項の上限は、<InlineMath math="k" /> が偶数なら <InlineMath math="M_k = 1 + 1/k" />、奇数なら <InlineMath math="M_k = 1 + 1/(k+1)" /> であり、<InlineMath math="M_k \to 1" /> である。同様に <InlineMath math="m_k \to -1" /> であり、<InlineMath math="\limsup a_n = 1" />、<InlineMath math="\liminf a_n = -1" /> となる。</p>
            </ContentBox>

            <Figure label="Figure 3.4-1" caption={<>数列 <InlineMath math="a_n=(-1)^n(1+1/n)" /> の上極限と下極限。上限の列（赤）は減少して <InlineMath math="\limsup" /> に、下限の列（緑）は増加して <InlineMath math="\liminf" /> に近づく。</>}>
                <Fig3_4_1 />
            </Figure>

            <p className="leading-relaxed">有界でない場合も見ます。</p>

            <ContentBox type="example" title="Example 3.4-2 (有界でない数列)">
                <p><InlineMath math="a_n = n(1 + (-1)^n)" />（偶数 <InlineMath math="n" /> で <InlineMath math="2n" />、奇数 <InlineMath math="n" /> で <InlineMath math="0" />）は上に有界でない。有界でない場合には、<InlineMath math="\displaystyle \sup_{n \ge k} a_n = \infty" /> であるから <InlineMath math="\limsup a_n = \infty" /> と約束する（同様に下に有界でないときは <InlineMath math="\liminf a_n = -\infty" />）。この数列では、すべての <InlineMath math="k" /> で <InlineMath math="\displaystyle \inf_{n \ge k} a_n = 0" /> であるから <InlineMath math="\liminf a_n = 0" /> となる。</p>
            </ContentBox>

            <p>
                <InlineMath math="M_k" /> は「項が進むにつれて考慮する範囲が狭まる」ため、最大値（上限）はどんどん小さくなるか維持される（単調減少）性質を持ちます。同様に <InlineMath math="m_k" /> は「一番深い谷」が除外される可能性があるため、徐々に突き上げられ単調増加します。これが単調収束定理からの「確実な収束」を保証する仕掛けです。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">基本性質</h2>

            <p>
                上極限と下極限の間の大小関係、および「集積点との関係」を示します。
            </p>

            <ContentBox type="proposition" title="Proposition 3.4-1 (上極限・下極限の基本性質)">
                <p>有界な実数列 <InlineMath math="\{a_n\}, \{b_n\}" /> について、以下の性質が成り立つ。</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>(1) 大小関係：<InlineMath math="\displaystyle \liminf_{n\to\infty} a_n \le \limsup_{n\to\infty} a_n" />。</li>
                    <li>(2) 符号の反転：<InlineMath math="\displaystyle \liminf_{n\to\infty}(-a_n) = -\limsup_{n\to\infty} a_n" />。</li>
                    <li>(3) 和の評価：<InlineMath math="\displaystyle \limsup_{n\to\infty}(a_n + b_n) \le \limsup_{n\to\infty} a_n + \limsup_{n\to\infty} b_n" />。</li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 任意の <InlineMath math="k" /> について <InlineMath math="m_k \le a_k \le M_k" /> であるから <InlineMath math="m_k \le M_k" /> であり、極限をとって <InlineMath math="\liminf a_n \le \limsup a_n" /> を得る。</p>
                <p className="mt-2">(2) <InlineMath math="\displaystyle \sup_{n \ge k}(-a_n) = -\inf_{n \ge k} a_n" /> であるから、<InlineMath math="k \to \infty" /> の極限をとれば <InlineMath math="\limsup(-a_n) = -\liminf a_n" /> となる。<InlineMath math="a_n" /> を <InlineMath math="-a_n" /> に置き換えて整理すれば (2) が従う。</p>
                <p className="mt-2">(3) 任意の <InlineMath math="n \ge k" /> について</p>
                <BlockMath math="a_n + b_n \le \sup_{j \ge k} a_j + \sup_{j \ge k} b_j" />
                <p className="mt-2">であるから、</p>
                <BlockMath math="\sup_{n \ge k}(a_n + b_n) \le \sup_{j \ge k} a_j + \sup_{j \ge k} b_j" />
                <p className="mt-2"><InlineMath math="k \to \infty" /> の極限をとって (3) を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 3.4-1 を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 3.4-3 (不等号が真に成り立つ例)">
                <p><InlineMath math="a_n = (-1)^n" />、<InlineMath math="b_n = -(-1)^n" /> とすると、<InlineMath math="\limsup a_n = \limsup b_n = 1" /> である。一方 <InlineMath math="a_n + b_n = 0" /> であるから</p>
                <BlockMath math="\limsup(a_n + b_n) = 0 < 2 = \limsup a_n + \limsup b_n" />
                <p className="mt-2">となる。(3) の不等号は一般には等号にならない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">収束との強力な同値条件</h2>

            <p>
                上極限と下極限という強力な挟み撃ちの道具を用いると、数列が収束するための必要十分条件を、極めてシンプルに表現することができます。
            </p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (数列が収束する同値条件)">
                <p>
                    有界な実数列 <InlineMath math="\{a_n\}" /> がある実数 <InlineMath math="\alpha" /> に収束するための必要十分条件は、上極限と下極限が一致することである。
                </p>
                <BlockMath math="\lim_{n\to\infty} a_n = \alpha \iff \limsup_{n\to\infty} a_n = \liminf_{n\to\infty} a_n = \alpha" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p className="mt-2 text-slate-700 dark:text-slate-300 font-bold">[<InlineMath math="\implies" /> の証明（収束するなら一致）]</p>
                <p className="mt-2"><InlineMath math="a_n \to \alpha" /> と仮定する。<br />
                    任意の <InlineMath math="\varepsilon > 0" /> に対し、ある <InlineMath math="N" /> が存在して</p>
                <BlockMath math="n \ge N \implies \alpha - \varepsilon < a_n < \alpha + \varepsilon" />
                <p className="mt-2">
                    <InlineMath math="k \ge N" /> なる任意の <InlineMath math="k" /> をとる。 <InlineMath math="n \ge k" /> となる全ての項 <InlineMath math="a_n" /> は <InlineMath math="[\alpha-\varepsilon, \alpha+\varepsilon]" /> の範囲に収まっている。
                    よって、その上限 <InlineMath math="M_k" /> と下限 <InlineMath math="m_k" /> も同じ範囲に収まらなければならない。
                    <BlockMath math="\alpha - \varepsilon \le m_k \le M_k \le \alpha + \varepsilon" />
                </p>
                <p className="mt-2">
                    <InlineMath math="k \to \infty" /> の極限をとれば、
                    <BlockMath math="\alpha - \varepsilon \le \liminf_{n\to\infty} a_n \le \limsup_{n\to\infty} a_n \le \alpha + \varepsilon" />
                </p>
                <p className="mt-2">
                    <InlineMath math="\varepsilon" /> は任意なので、<InlineMath math="\alpha \le \liminf a_n \le \limsup a_n \le \alpha" /> となり、両極限は <InlineMath math="\alpha" /> に一致する。
                </p>

                <p className="mt-4 text-slate-700 dark:text-slate-300 font-bold">[<InlineMath math="\impliedby" /> の証明（一致するなら収束）]</p>
                <p className="mt-2">
                    上極限と下極限がともに等しい値 <InlineMath math="\alpha" /> を持つと仮定する。この極限値は <InlineMath math="M_k" /> と <InlineMath math="m_k" /> の極限である。
                </p>
                <p className="mt-2">
                    任意の自然数 <InlineMath math="n" /> について、以下の関係が常に成り立つ。
                    <BlockMath math="m_n = \inf_{k \ge n} a_k \le a_n \le \sup_{k \ge n} a_k = M_n" />
                    すなわち、
                    <BlockMath math="m_n \le a_n \le M_n" />
                </p>
                <p className="mt-2">
                    ここで <InlineMath math="n \to \infty" /> とすると、仮定より左辺 <InlineMath math="m_n \to \alpha" /> かつ右辺 <InlineMath math="M_n \to \alpha" /> となる。<br />
                    したがって、「はさみうちの原理」により、真ん中に挟まれた数列 <InlineMath math="a_n" /> も極限 <InlineMath math="\alpha" /> に収束する。
                    <BlockMath math="\lim_{n\to\infty} a_n = \alpha" />
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                上極限・下極限は、集積点の言葉でも言い換えられます。
            </p>

            <ContentBox type="proposition" title="Proposition 3.4-2 (上極限と最大の集積点)">
                <p>有界な実数列 <InlineMath math="\{a_n\}" /> について、<InlineMath math="\limsup a_n" /> は <InlineMath math="\{a_n\}" /> の最大の集積点であり、<InlineMath math="\liminf a_n" /> は最小の集積点である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="L = \limsup a_n" /> とする。<InlineMath math="L" /> が集積点であること：部分列を帰納的に定める。<InlineMath math="n_{k-1}" /> まで定めたとき、<InlineMath math="M_{n_{k-1}+1}" /> は <InlineMath math="\{a_n \mid n \ge n_{k-1}+1\}" /> の上限であるから、<InlineMath math="a_{n_k} > M_{n_{k-1}+1} - 1/k" /> となる <InlineMath math="n_k \ge n_{k-1}+1" /> がとれる。このとき <InlineMath math="M_{n_{k-1}+1} - 1/k < a_{n_k} \le M_{n_{k-1}+1}" /> であり、<InlineMath math="M_k \to L" /> であるから <InlineMath math="a_{n_k} \to L" /> となる。</p>
                <p className="mt-2"><InlineMath math="L" /> が最大であること：<InlineMath math="c" /> を集積点とし、<InlineMath math="a_{n_j} \to c" /> とする。任意の <InlineMath math="k" /> に対して <InlineMath math="n_j \ge k" /> となる <InlineMath math="j" /> について <InlineMath math="a_{n_j} \le M_k" /> であるから、<InlineMath math="j \to \infty" /> として <InlineMath math="c \le M_k" /> となる。<InlineMath math="k \to \infty" /> として <InlineMath math="c \le L" /> を得る。下極限は Proposition 3.4-1 (2) により上極限に帰着する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 3.4-2 の使い方を、例で見ておきます。
            </p>

            <ContentBox type="example" title="Example 3.4-4 (集積点との対応)">
                <p><InlineMath math="a_n = \sin(n\pi/2)" /> は、すべての <InlineMath math="k" /> について <InlineMath math="\displaystyle \sup_{n \ge k} a_n = 1" />、<InlineMath math="\displaystyle \inf_{n \ge k} a_n = -1" /> であるから、<InlineMath math="\limsup a_n = 1" />、<InlineMath math="\liminf a_n = -1" /> である。これは Example 3.2-2 で求めた集積点 <InlineMath math="-1, 0, 1" /> のうち最大のものと最小のものに一致する。</p>
            </ContentBox>

            <p>
                上極限は、べき級数の収束半径を決める量としても現れます。
            </p>

            <ContentBox type="remark" title="上極限の応用">
                <p>上極限・下極限は、数列が収束するかどうかにかかわらず、有界な数列に対して常に定まる量です。この性質は、べき級数の収束半径を与えるコーシー＝アダマールの公式（8.2 節）や、フーリエ解析 における級数の挙動の評価で活躍します。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「上極限・下極限」を学びました。大切な点を次に整理します。続く §3.5 では「無限級数の収束と絶対収束」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>上極限・下極限</strong>は、有界な数列であれば収束しなくても必ず存在する安定した指標である。</li>
                    <li>上極限は最大の集積点、下極限は最小の集積点を表す。常に <InlineMath math="\liminf \le \limsup" /> が成り立つ。</li>
                    <li><strong>はさみうちによる収束判定</strong>：数列が収束することと、上極限と下極限がピタリと一致することは完全に同値（同じ意味）である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
