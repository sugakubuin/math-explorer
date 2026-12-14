import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function OptimalityConditions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">劣微分を使うと、凸関数の最小化の条件が1行で書けます。微分できない関数や、制約のある問題も同じ形になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">最適化の理論の中心は、与えられた点が解であるかを判定する条件です。凸の場合には、局所的な条件が、解であることの必要かつ十分な条件になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">無制約の最適性条件</h2>

            <ContentBox type="theorem" title="Theorem 4.5-1 (フェルマーの規則)">
                <p><InlineMath math="f" /> を真凸関数とする。<InlineMath math="x" /> が <InlineMath math="f" /> の最小点であることは、次の条件と同値である。</p>
                <BlockMath math="0 \in \partial f(x)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="0 \in \partial f(x)" /> は、すべての <InlineMath math="z" /> で <InlineMath math="f(z) \ge f(x)" /> が成り立つことである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">証明は定義の言い換えにすぎません。価値は、劣微分の計算規則と組み合わせて、右の条件を具体的に解けることにあります。</p>

            <ContentBox type="example" title="Example 4.5-1 (中央値)">
                <p>実数 <InlineMath math="a_1 < a_2 < a_3" /> に対し <InlineMath math="\displaystyle f(x) = \sum|x - a_i|" /> を最小にする。<InlineMath math="x = a_2" /> では、<InlineMath math="\partial f(a_2) = 1 + [-1,1] - 1 = [-1,1]" /> で <InlineMath math="0" /> を含む。よって中央値 <InlineMath math="a_2" /> が最小点である。他の点では劣微分は <InlineMath math="\{\pm1\}" /> や <InlineMath math="\{\pm3\}" />、あるいは <InlineMath math="0" /> を含まない区間になる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-2 (1次元のしきい値)">
                <p><InlineMath math="f(x) = (x - b)^2/2 + \lambda|x|" /> では、条件は <InlineMath math="b - x \in \lambda\,\partial|x|" /> である。解くと、<InlineMath math="b > \lambda" /> で <InlineMath math="x = b - \lambda" />、<InlineMath math="b < -\lambda" /> で <InlineMath math="x = b + \lambda" />、<InlineMath math="|b| \le \lambda" /> で <InlineMath math="x = 0" /> となる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">具体例では、場合分けをしながら条件を解きました。劣微分が集合になる点が解の候補として特別な役割をもち、ある範囲のデータに対して解が同じ点にとどまります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">制約つきの最適性条件</h2>
            <p className="leading-relaxed">制約は指示関数で表して、和の公式を使います。</p>

            <ContentBox type="theorem" title="Theorem 4.5-2 (制約つき最適性条件)">
                <p><InlineMath math="f" /> を真凸関数、<InlineMath math="C" /> を凸集合とし、<InlineMath math="\mathrm{ri}(\mathrm{dom}\,f) \cap \mathrm{ri}\,C \ne \emptyset" /> とする。<InlineMath math="x \in C" /> が <InlineMath math="C" /> 上の最小点であることは、ある <InlineMath math="g \in \partial f(x)" /> が</p>
                <BlockMath math="-g \in N_C(x)" />
                <p>を満たすことと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 3.4-2 と Theorem 4.5-1 より、条件は <InlineMath math="0 \in \partial(f + \delta_C)(x)" /> である。Theorem 4.3-1 より右辺は <InlineMath math="\partial f(x) + N_C(x)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">微分可能な場合は、よく知られた形になります。</p>

            <ContentBox type="corollary" title="Corollary 4.5-1 (変分不等式と射影)">
                <p><InlineMath math="f" /> を <InlineMath math="\mathbb{R}^n" /> 上の微分可能な凸関数、<InlineMath math="C" /> を空でない閉凸集合、<InlineMath math="\gamma > 0" /> とする。<InlineMath math="x \in C" /> について、次は同値である。</p>
                <p>(1) <InlineMath math="x" /> は <InlineMath math="C" /> 上の最小点である。</p>
                <p>(2) すべての <InlineMath math="z \in C" /> で <InlineMath math="\langle\nabla f(x), z - x\rangle \ge 0" /> である。</p>
                <p>(3) <InlineMath math="x = P_C(x - \gamma\nabla f(x))" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) と (2) の同値は、Theorem 4.5-2 で <InlineMath math="g = \nabla f(x)" /> とした条件である。<InlineMath math="-\nabla f(x) \in N_C(x)" /> は <InlineMath math="(x - \gamma\nabla f(x)) - x \in N_C(x)" /> と同じで、Theorem 2.1-2 よりこれは (3) を意味する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">制約つきの条件は、解では目的関数を減らす向きが、制約に妨げられて進めない向きだけになる、ということを述べています。勾配の逆向きが法線錐に入るという図形的な形です。</p>
            <p className="leading-relaxed">射影の場合を思い出すと、制約がある最小化では、解で勾配が <InlineMath math="0" /> になる必要はありません。境界の外へ向かって下がっていても、そちらへは進めないからです。</p>

            <p className="leading-relaxed">条件 (3) は不動点の形をしているので、そのまま反復法になります。これは射影勾配法と呼ばれ、Chapter 8 の前向き後向き分割の特別な場合です。</p>

            <ContentBox type="example" title="Example 4.5-3 (単体上の線形関数)">
                <p>確率単体 <InlineMath math="\Delta_n" /> 上で <InlineMath math="\langle c, x\rangle" /> を最小にする。条件 (2) は <InlineMath math="\langle c, z - x\rangle \ge 0" />（<InlineMath math="z \in \Delta_n" />）で、<InlineMath math="x" /> の正の成分が、<InlineMath math="c_i" /> が最小となる添字にだけあることと同値である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="局所最適が大域最適">
                <p>凸問題では、条件 <InlineMath math="0 \in \partial f(x)" /> が必要かつ十分です。非凸の問題では、この条件は停留点を与えるだけで、最小とは限りません。機械学習の理論で、凸性の有無が重視されるのはこのためです。</p>
            </ContentBox>
            <p className="leading-relaxed">本節の条件は解を特徴づけますが、解を直接与えるとは限りません。条件を不動点の形に書き直して反復する方法を、第8章で詳しく調べます。</p>

            <ContentBox type="note" title="§4.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>最小点は <InlineMath math="0 \in \partial f(x)" /> で特徴づけられる（Theorem 4.5-1）。</li>
                    <li>制約つきでは、劣勾配の逆向きが法線錐に入ることが条件である（Theorem 4.5-2）。</li>
                    <li>微分可能な場合は、変分不等式や射影の不動点として表せる（Corollary 4.5-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
