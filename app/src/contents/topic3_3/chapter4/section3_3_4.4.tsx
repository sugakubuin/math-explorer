import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LpCompleteness() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                ノルム空間で極限操作を自由に行うには、コーシー列が必ず収束すること、すなわち完備性が必要です。リーマン積分可能な関数の空間は完備ではありませんでしたが、<InlineMath math="L^p" /> 空間は完備です。これがリース＝フィッシャーの定理であり、ルベーグ積分を使う最大の理由の1つです。以下、<InlineMath math="(X, \mathcal{A}, \mu)" /> を測度空間とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リース＝フィッシャーの定理</h2>

            <p className="leading-relaxed">
                完備性を直接示すより、級数の収束で言い換えた方が扱いやすくなります。ノルム空間の級数 <InlineMath math="\sum g_k" /> で <InlineMath math="\sum \|g_k\| < \infty" /> となるものを<b>絶対収束級数</b>といいます。
            </p>

            <ContentBox type="lemma" title="Lemma 4.4-1 (完備性の判定)">
                <p>ノルム空間 <InlineMath math="V" /> が完備であるための必要十分条件は、<InlineMath math="V" /> の任意の絶対収束級数が <InlineMath math="V" /> の中で収束することである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>必要性</b>：<InlineMath math="\sum \|g_k\| < \infty" /> ならば、部分和 <InlineMath math="\displaystyle S_n = \sum_{k \le n} g_k" /> は <InlineMath math="m > n" /> のとき <InlineMath math="\displaystyle \|S_m - S_n\| \le \sum_{k = n+1}^m \|g_k\|" /> を満たすのでコーシー列であり、完備性より収束する。</p>
                <p><b>十分性</b>：<InlineMath math="(f_n)" /> をコーシー列とする。<InlineMath math="n_1 < n_2 < \cdots" /> を、<InlineMath math="m, n \ge n_k" /> ならば <InlineMath math="\|f_m - f_n\| < 2^{-k}" /> となるように選ぶ。級数</p>
                <BlockMath math="f_{n_1} + \sum_{k=1}^\infty (f_{n_{k+1}} - f_{n_k})" />
                <p>は <InlineMath math="\sum \|f_{n_{k+1}} - f_{n_k}\| < \sum 2^{-k} < \infty" /> より絶対収束するので、仮定よりある <InlineMath math="f" /> に収束する。その部分和は <InlineMath math="f_{n_{k+1}}" /> なので <InlineMath math="f_{n_k} \to f" /> である。コーシー列が収束する部分列をもてば列全体も同じ極限に収束する（位相空間論）ので、<InlineMath math="f_n \to f" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                この判定法を使って、連続関数の空間に積分のノルムを入れると完備でないことを確かめます。
            </p>

            <ContentBox type="example" title="Example 4.4-1 (完備でないノルム空間の例)">
                <p><InlineMath math="[0, 1]" /> 上の連続関数全体 <InlineMath math="C([0, 1])" /> に、ノルム <InlineMath math="\displaystyle \|f\|_1 = \int_0^1 |f| \, dx" /> を入れる。<InlineMath math="n \ge 2" /> について、<InlineMath math="h_n" /> を <InlineMath math="[0, 1/2]" /> で <InlineMath math="0" />、<InlineMath math="[1/2 + 1/n, 1]" /> で <InlineMath math="1" />、その間で一次関数とする連続関数とする。<InlineMath math="g_k = h_{2^{k+1}} - h_{2^k}" />（<InlineMath math="k \ge 1" />）とおくと、<InlineMath math="0 \le g_k" /> は幅 <InlineMath math="2^{-k}" /> の区間でしか <InlineMath math="0" /> でなく、</p>
                <BlockMath math="\|g_k\|_1 = \frac{1}{2}\Bigl(\frac{1}{2^k} - \frac{1}{2^{k+1}}\Bigr) = 2^{-k-2}" />
                <p>である。よって <InlineMath math="h_2 + \sum g_k" /> は絶対収束する。その部分和 <InlineMath math="h_{2^{k+1}}" /> は <InlineMath math="L^1" /> で <InlineMath math="\mathbf{1}_{(1/2, 1]}" /> に収束するが、<InlineMath math="\mathbf{1}_{(1/2, 1]}" /> と a.e. で等しい連続関数は存在しない（<InlineMath math="1/2" /> の左右で値が <InlineMath math="0" /> と <InlineMath math="1" /> になる）。極限は一意なので、この級数は <InlineMath math="C([0, 1])" /> の中では収束しない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="L^p" /> では、単調収束定理と優収束定理が絶対収束級数の収束を保証します。
            </p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (リース＝フィッシャーの定理)">
                <p><InlineMath math="1 \le p \le \infty" /> について、<InlineMath math="L^p(\mu)" /> は完備である。すなわち、<InlineMath math="L^p(\mu)" /> はバナッハ空間（完備なノルム空間）である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 4.4-1 により、絶対収束級数 <InlineMath math="\sum g_k" />（<InlineMath math="B = \sum \|g_k\|_p < \infty" />）が <InlineMath math="L^p" /> で収束することを示せばよい。</p>
                <p><b><InlineMath math="1 \le p < \infty" /> の場合</b>：<InlineMath math="\displaystyle G_N = \sum_{k \le N} |g_k|" />、<InlineMath math="\displaystyle G = \sum_{k=1}^\infty |g_k|" /> とおく。ミンコフスキーの不等式（Theorem 4.3-2）より <InlineMath math="\|G_N\|_p \le B" /> であり、<InlineMath math="G_N^p \uparrow G^p" /> なので、単調収束定理より</p>
                <BlockMath math="\int G^p \, d\mu = \lim_{N \to \infty} \int G_N^p \, d\mu \le B^p" />
                <p>である。Corollary 3.2-1 (2) より <InlineMath math="G < \infty" /> a.e. なので、級数 <InlineMath math="\sum g_k(x)" /> はほとんどすべての <InlineMath math="x" /> で絶対収束する。その和を <InlineMath math="S(x)" />（収束しない零集合上では <InlineMath math="0" />）とおくと、<InlineMath math="S" /> は可測で <InlineMath math="|S| \le G" /> なので <InlineMath math="S \in L^p" /> である。部分和 <InlineMath math="S_N" /> について、a.e. で</p>
                <BlockMath math="|S - S_N|^p \le \Bigl(\sum_{k > N} |g_k|\Bigr)^p \le G^p" />
                <p>であり、左辺は a.e. で <InlineMath math="0" /> に収束する。<InlineMath math="G^p" /> は可積分なので、優収束定理より <InlineMath math="\|S - S_N\|_p^p \to 0" /> である。</p>
                <p><b><InlineMath math="p = \infty" /> の場合</b>：Proposition 4.2-1 より、零集合 <InlineMath math="N_k" /> の外で <InlineMath math="|g_k| \le \|g_k\|_\infty" /> である。<InlineMath math="N = \bigcup N_k" /> の外では <InlineMath math="\sum |g_k(x)| \le B" /> なので、級数は <InlineMath math="N" /> の外で一様に絶対収束し、その和 <InlineMath math="S" /> について</p>
                <BlockMath math="\|S - S_N\|_\infty \le \sum_{k > N} \|g_k\|_\infty \to 0" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                数え上げ測度の場合、この定理は数列空間 <InlineMath math="\ell^p" /> の完備性を意味します。<InlineMath math="\ell^2" /> で、成分ごとの議論で確かめておきます。
            </p>

            <ContentBox type="example" title={<span>Example 4.4-2 (<InlineMath math="\ell^2" /> の完備性の確認)</span>}>
                <p><InlineMath math="a^{(n)} = (a^{(n)}_j)_j" /> を <InlineMath math="\ell^2" /> のコーシー列とする。各 <InlineMath math="j" /> について <InlineMath math="|a^{(m)}_j - a^{(n)}_j| \le \|a^{(m)} - a^{(n)}\|_2" /> なので、成分の数列 <InlineMath math="(a^{(n)}_j)_n" /> はコーシー列であり、極限 <InlineMath math="a_j" /> をもつ。</p>
                <p><InlineMath math="\varepsilon > 0" /> について、<InlineMath math="m, n \ge n_0" /> で <InlineMath math="\|a^{(m)} - a^{(n)}\|_2 < \varepsilon" /> とする。任意の <InlineMath math="J" /> について <InlineMath math="\displaystyle \sum_{j \le J} |a^{(m)}_j - a^{(n)}_j|^2 < \varepsilon^2" /> であり、<InlineMath math="m \to \infty" /> とすると <InlineMath math="\displaystyle \sum_{j \le J} |a_j - a^{(n)}_j|^2 \le \varepsilon^2" />、さらに <InlineMath math="J \to \infty" /> として <InlineMath math="\|a - a^{(n)}\|_2 \le \varepsilon" />（<InlineMath math="n \ge n_0" />）を得る。よって <InlineMath math="a = (a - a^{(n_0)}) + a^{(n_0)} \in \ell^2" /> であり、<InlineMath math="a^{(n)} \to a" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="L^p" /> 収束と概収束</h2>

            <p className="leading-relaxed">
                リース＝フィッシャーの定理の証明は、<InlineMath math="L^p" /> 収束と概収束の関係についての情報も含んでいます。
            </p>

            <ContentBox type="corollary" title="Corollary 4.4-1 (部分列の概収束)">
                <p><InlineMath math="1 \le p < \infty" /> とし、<InlineMath math="f_n \to f" />（<InlineMath math="L^p" /> 収束）とする。このとき部分列 <InlineMath math="f_{n_k}" /> で <InlineMath math="f_{n_k} \to f" /> a.e. となるものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\|f_{n_k} - f\|_p < 2^{-k}" /> となる部分列を選ぶ。<InlineMath math="g_k = f_{n_k} - f" /> は <InlineMath math="\sum \|g_k\|_p < \infty" /> を満たすので、Theorem 4.4-1 の証明より <InlineMath math="G = \sum |g_k|" /> は <InlineMath math="L^p" /> に属し、<InlineMath math="G < \infty" /> a.e. である。収束する級数の項は <InlineMath math="0" /> に収束するので、ほとんどすべての <InlineMath math="x" /> で <InlineMath math="g_k(x) \to 0" />、すなわち <InlineMath math="f_{n_k}(x) \to f(x)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                部分列をとることは省けません。§2.4 のタイプライター列が再び反例になります。
            </p>

            <ContentBox type="example" title="Example 4.4-3 (部分列が必要な例)">
                <p>Example 2.4-5 のタイプライター列 <InlineMath math="f_{2^m + j} = \mathbf{1}_{[j2^{-m}, (j+1)2^{-m}]}" /> は、<InlineMath math="\|f_n\|_p^p = 2^{-m} \to 0" /> なので <InlineMath math="L^p([0, 1])" /> で <InlineMath math="0" /> に収束する。しかし、どの点でも <InlineMath math="f_n(x)" /> は収束しない。部分列 <InlineMath math="f_{2^m} = \mathbf{1}_{[0, 2^{-m}]}" /> は <InlineMath math="0" /> に概収束し、Corollary 4.4-1 の結論を満たす。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="L^p" /> 収束は、測度収束よりも強い収束です。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 4.4-1 (<InlineMath math="L^p" /> 収束と測度収束)</span>}>
                <p><InlineMath math="1 \le p < \infty" /> とし、<InlineMath math="f_n \to f" />（<InlineMath math="L^p" /> 収束）とする。このとき <InlineMath math="f_n" /> は <InlineMath math="f" /> に測度収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varepsilon > 0" /> とする。<InlineMath math="\{|f_n - f| \ge \varepsilon\} = \{|f_n - f|^p \ge \varepsilon^p\}" /> なので、マルコフの不等式（Proposition 3.2-2）より</p>
                <BlockMath math="\mu(\{|f_n - f| \ge \varepsilon\}) \le \frac{1}{\varepsilon^p} \|f_n - f\|_p^p \to 0" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                逆向きは成り立ちません。質量が1点に集中する列が反例です。
            </p>

            <ContentBox type="example" title="Example 4.4-4 (逆が成り立たない例)">
                <p><InlineMath math="[0, 1]" /> 上の <InlineMath math="f_n = n\mathbf{1}_{(0, 1/n)}" /> は、<InlineMath math="0 < \varepsilon \le n" /> のとき <InlineMath math="\lambda(\{|f_n| \ge \varepsilon\}) = 1/n \to 0" /> なので、<InlineMath math="0" /> に測度収束する。しかし <InlineMath math="\|f_n - 0\|_1 = 1" /> はすべての <InlineMath math="n" /> で成り立つので、<InlineMath math="L^1" /> では <InlineMath math="0" /> に収束しない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="L^p" /> の完備性は、関数解析の出発点になります。
            </p>

            <ContentBox type="remark" title={<span>バナッハ空間としての <InlineMath math="L^p" /> と関数解析への繋がり</span>}>
                <p>完備なノルム空間をバナッハ空間といいます。<InlineMath math="L^p" /> がバナッハ空間であることにより、関数方程式の解を逐次近似の極限として構成したり（縮小写像の原理）、作用素の性質を調べたりすることが可能になります。また、<InlineMath math="1 \le p < \infty" /> のとき、<InlineMath math="L^p" /> 上の有界線形汎関数は共役指数 <InlineMath math="q" /> の <InlineMath math="L^q" /> の元で表されること（双対性 <InlineMath math="(L^p)^* \cong L^q" />、<InlineMath math="\sigma" />-有限の仮定のもとで <InlineMath math="p = 1" /> も含む）が知られています。これらは関数解析で扱います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「<InlineMath math="L^p" />空間の完備性」について見てきました。最後に、要点をまとめておきます。次の §4.5 では「稠密性」を扱います。
            </p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ノルム空間が完備であることは、絶対収束級数がすべて収束することと同値である。</li>
                    <li><InlineMath math="1 \le p \le \infty" /> で <InlineMath math="L^p" /> は完備であり、バナッハ空間である（リース＝フィッシャーの定理）。</li>
                    <li><InlineMath math="L^p" /> 収束する列は、概収束する部分列をもつ。列全体は概収束するとは限らない。</li>
                    <li><InlineMath math="L^p" /> 収束は測度収束を導くが、逆は成り立たない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
