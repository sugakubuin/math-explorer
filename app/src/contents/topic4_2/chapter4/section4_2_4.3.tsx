import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function NormalFamiliesAndMontel() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">リーマンの写像定理は、ある最大値問題の解を取り出して証明します。そのためには、関数の列から収束する部分列を選べる条件が必要です。本節で学ぶ正規族の理論は、有界な実数列から収束部分列を選ぶ定理の、関数版にあたります。</p>

            <p className="leading-relaxed">流れとしては、まず収束の意味を定め、次に一般の位相的な判定法を示し、最後に正則関数の場合に適用します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">最大値を実現する関数を作るには、候補の列をとり、その極限が存在することを示すのが標準的な方法です。無限次元の関数の空間では、有界というだけでは収束部分列が取れないのが難点です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">広義一様収束と正規族</h2>

            <ContentBox type="definition" title="Definition 4.3-1 (正規族)">
                <p>領域 <InlineMath math="D" /> 上の関数列が、<InlineMath math="D" /> のすべてのコンパクト部分集合上で一様収束することを<b>広義一様収束（コンパクト収束、局所一様収束）</b>という。関数族 <InlineMath math="\mathcal{F} \subset \mathcal{O}(D)" /> の任意の列が広義一様収束する部分列をもつとき、<InlineMath math="\mathcal{F}" /> を<b>正規族（normal family）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (正規な族と正規でない族)">
                <p><InlineMath math="\mathbb{D}" /> 上の <InlineMath math="\{z^n\}" /> は <InlineMath math="0" /> に広義一様収束するので正規である。<InlineMath math="\{nz\}" /> は、<InlineMath math="z = 0" /> で値 <InlineMath math="0" />、他の点で発散するので、どの部分列も正則関数に収束せず正規でない。</p>
            </ContentBox>
            <p className="leading-relaxed">正則関数の広義一様極限は、よい性質を保ちます。</p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (ワイエルシュトラスの収束定理)">
                <p><InlineMath math="f_n \in \mathcal{O}(D)" /> が <InlineMath math="f" /> に広義一様収束すれば、<InlineMath math="f \in \mathcal{O}(D)" /> で、<InlineMath math="f_n'" /> は <InlineMath math="f'" /> に広義一様収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>正則性は 3-2 複素解析I の Corollary 5.2-1 である。閉円板 <InlineMath math="\overline{D(a, 2r)} \subset D" /> をとると、<InlineMath math="|z - a| \le r" /> で中心 <InlineMath math="z" />、半径 <InlineMath math="r" /> の円周に対するコーシーの評価より</p>
                <BlockMath math="|f_n'(z) - f'(z)| \le \frac1r \max_{\overline{D(a,2r)}}|f_n - f|" />
                <p>となる。コンパクト集合は有限個のこのような円板で覆える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">極限が正則性を保つことはわかりました。残るは、そもそも収束する部分列が取れるのはいつかという問題です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">アスコリ＝アルツェラの定理</h2>
            <p className="leading-relaxed">部分列を取り出す一般的な原理を準備します。</p>

            <ContentBox type="definition" title="Definition 4.3-2 (同程度連続と局所一様有界)">
                <p>距離空間 <InlineMath math="(Y, d)" /> への写像の族 <InlineMath math="\mathcal{F}" /> が <InlineMath math="D" /> で<b>同程度連続（equicontinuous）</b>とは、各点 <InlineMath math="a" /> と <InlineMath math="\varepsilon > 0" /> に対して <InlineMath math="a" /> の近傍があり、すべての <InlineMath math="f \in \mathcal{F}" /> で <InlineMath math="d(f(z), f(a)) < \varepsilon" /> となることをいう。複素数値の族が各コンパクト集合上で一様に有界なとき<b>局所一様有界（locally uniformly bounded）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-2 (微分の一様有界性)">
                <p><InlineMath math="\mathbb{D}" /> 上で <InlineMath math="|f'| \le 1" /> を満たす正則関数の族は、<InlineMath math="|f(z) - f(a)| \le |z - a|" /> より同程度連続である。定数を足した <InlineMath math="\{z + n\}" /> もこの族に入るので、局所一様有界とは限らない。</p>
            </ContentBox>
            <p className="leading-relaxed">値がコンパクトな範囲に収まれば、同程度連続性だけで十分です。</p>

            <ContentBox type="theorem" title="Theorem 4.3-2 (アスコリ＝アルツェラの定理)">
                <p><InlineMath math="Y" /> をコンパクト距離空間とし、写像 <InlineMath math="f_n : D \to Y" /> の列が同程度連続とする。このとき <InlineMath math="D" /> で広義一様収束する部分列がある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="D" /> の有理点（実部も虚部も有理数の点）を <InlineMath math="q_1, q_2, \ldots" /> と並べる。<InlineMath math="Y" /> はコンパクトなので、<InlineMath math="q_1" /> で収束する部分列、その中から <InlineMath math="q_2" /> で収束する部分列、と順に選び、対角線の列 <InlineMath math="g_k" /> をとる。<InlineMath math="g_k" /> はすべての <InlineMath math="q_j" /> で収束する。</p>
                <p><InlineMath math="K \subset D" /> をコンパクト、<InlineMath math="\varepsilon > 0" /> とする。同程度連続性より、<InlineMath math="K" /> の各点に近傍 <InlineMath math="U" /> があって <InlineMath math="d(g_k(z), g_k(w)) < \varepsilon" />（<InlineMath math="z, w \in U" />）となる。<InlineMath math="K" /> を有限個の <InlineMath math="U" /> で覆い、各 <InlineMath math="U" /> から有理点 <InlineMath math="q" /> を1つとる。<InlineMath math="k, l" /> が大きければこれら有限個の <InlineMath math="q" /> で <InlineMath math="d(g_k(q), g_l(q)) < \varepsilon" /> だから、<InlineMath math="z \in U" /> で</p>
                <BlockMath math="d(g_k(z), g_l(z)) < 3\varepsilon" />
                <p>となる。<InlineMath math="Y" /> は完備なので、<InlineMath math="g_k" /> は <InlineMath math="K" /> 上一様収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">一般の原理に、正則関数ならではのコーシーの評価式を組み合わせます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">モンテルの定理</h2>
            <p className="leading-relaxed">正則関数では、有界性だけから同程度連続性が出ます。これは実関数にはない性質です。</p>

            <ContentBox type="theorem" title="Theorem 4.3-3 (モンテルの定理)">
                <p>局所一様有界な族 <InlineMath math="\mathcal{F} \subset \mathcal{O}(D)" /> は正規族である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>閉円板 <InlineMath math="\overline{D(a,2r)} \subset D" /> 上で <InlineMath math="|f| \le M" /> とする。<InlineMath math="|z - a| < r" /> ではコーシーの評価より <InlineMath math="|f'(z)| \le M/r" /> だから、<InlineMath math="|f(z) - f(a)| \le (M/r)|z - a|" /> となり、<InlineMath math="\mathcal{F}" /> は同程度連続である。<InlineMath math="D" /> をコンパクト集合の増大列 <InlineMath math="K_m" /> で覆う。各 <InlineMath math="K_m" /> の内部では値が有界閉円板に収まるので Theorem 4.3-2 を適用でき、順に部分列を選んで対角線をとれば、<InlineMath math="D" /> で広義一様収束する部分列を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">実関数 <InlineMath math="\sin nx" /> は一様有界でも収束部分列をもちません。複素数の範囲では <InlineMath math="\sin nz" /> が有界でないので、矛盾はしません。</p>

            <ContentBox type="example" title="Example 4.3-3 (単位円板への写像の族)">
                <p><InlineMath math="D" /> から <InlineMath math="\mathbb{D}" /> への正則関数の全体は、定数 <InlineMath math="1" /> で一様に有界なので正規族である。極限関数の値は閉円板 <InlineMath math="\overline{\mathbb{D}}" /> に入る。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フルヴィッツの定理</h2>
            <p className="leading-relaxed">極限で零点や単射性がどう振る舞うかを調べます。</p>

            <ContentBox type="theorem" title="Theorem 4.3-4 (フルヴィッツの定理)">
                <p><InlineMath math="f_n \in \mathcal{O}(D)" /> が零点をもたず、<InlineMath math="f" /> に広義一様収束するとする。このとき <InlineMath math="f" /> は零点をもたないか、恒等的に <InlineMath math="0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f \ne 0" /> で <InlineMath math="f(a) = 0" /> と仮定する。零点は孤立するので、円周 <InlineMath math="C : |z - a| = r" /> 上で <InlineMath math="f \ne 0" />、<InlineMath math="|f| \ge m > 0" /> となる <InlineMath math="r" /> がある。大きな <InlineMath math="n" /> では <InlineMath math="C" /> 上で <InlineMath math="|f_n - f| < m" /> だから、ルーシェの定理より <InlineMath math="f_n" /> は円内に <InlineMath math="f" /> と同じ個数の零点をもつ。これは <InlineMath math="f_n" /> に零点がないことに反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">単射性についての系が、次節で使う形です。</p>

            <ContentBox type="corollary" title="Corollary 4.3-1 (単射な関数の極限)">
                <p><InlineMath math="f_n \in \mathcal{O}(D)" /> が単射で <InlineMath math="f" /> に広義一様収束すれば、<InlineMath math="f" /> は単射か定数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> が定数でないとし、<InlineMath math="a \in D" /> をとる。領域 <InlineMath math="D \setminus \{a\}" /> で <InlineMath math="f_n - f_n(a)" /> は零点をもたず、<InlineMath math="f - f(a)" /> に広義一様収束する。極限は恒等的に <InlineMath math="0" /> ではないので、Theorem 4.3-4 より零点をもたない。よって <InlineMath math="f(z) \ne f(a)" />（<InlineMath math="z \ne a" />）である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="コンパクト性の言葉で">
                <p><InlineMath math="\mathcal{O}(D)" /> に広義一様収束の位相を入れると距離づけ可能な完備空間になります。モンテルの定理は「この空間では、有界閉集合がコンパクトである」と言い換えられます。無限次元ノルム空間では閉単位球がコンパクトでないことと対照的です。関数解析の言葉では、<InlineMath math="\mathcal{O}(D)" /> はノルム空間ではないフレシェ空間です。</p>
            </ContentBox>
            <p className="leading-relaxed">有界性という確かめやすい条件から、収束する部分列の存在が従うことがわかりました。次節では、この事実を使って、目的の写像を極値問題の解として取り出します。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>正規族は、広義一様収束する部分列がとれる族である（Definition 4.3-1）。</li>
                    <li>局所一様有界な正則関数の族は正規である（Theorem 4.3-3）。</li>
                    <li>零点のない関数の極限は、零点がないか恒等的に <InlineMath math="0" /> である（Theorem 4.3-4）。</li>
                    <li>単射な正則関数の極限は単射か定数である（Corollary 4.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
