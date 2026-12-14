import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function KummerTheory() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">体論の基礎で、1 の原始 <InlineMath math="n" /> 乗根を含む体では、<InlineMath math="n" /> 次巡回拡大は <InlineMath math="n" /> 乗根の添加であることを学びました。方程式の可解性の理論を支えた結果です。</p>

            <p className="leading-relaxed">この節では、複数の冪根をまとめて添加することで、指数が <InlineMath math="n" /> を割るアーベル拡大をすべて分類します。以下、<InlineMath math="n \geq 1" /> とし、<InlineMath math="F" /> の標数は <InlineMath math="n" /> を割らず、<InlineMath math="F" /> は 1 の原始 <InlineMath math="n" /> 乗根を含むとします。<InlineMath math="\mu_n" /> で 1 の <InlineMath math="n" /> 乗根の群を表します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">クンマーの対</h2>

            <p className="leading-relaxed">有限群の指数が <InlineMath math="n" /> を割るとは、すべての元の <InlineMath math="n" /> 乗が単位元になることです。このようなアーベル拡大を、まとめて調べる対象にします。</p>

            <ContentBox type="definition" title="Definition 3.5-1 (クンマー拡大)">
                <p>有限次ガロア拡大 <InlineMath math="K/F" /> で、ガロア群がアーベル群で指数が <InlineMath math="n" /> を割るものを、指数 <InlineMath math="n" /> の<b>クンマー拡大（Kummer extension）</b>という。<InlineMath math="F^{\times n} \subset \Delta \subset F^\times" /> となる部分群 <InlineMath math="\Delta" /> に対し、<InlineMath math="a \in \Delta" /> の <InlineMath math="n" /> 乗根をすべて添加した体を <InlineMath math="K_\Delta = F(\sqrt[n]{\Delta})" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-1 (複数の平方根)">
                <p><InlineMath math="F = \mathbb{Q}" />、<InlineMath math="n = 2" />、<InlineMath math="\Delta" /> を <InlineMath math="2, 3" /> と <InlineMath math="\mathbb{Q}^{\times 2}" /> が生成する群とする。<InlineMath math="K_\Delta = \mathbb{Q}(\sqrt{2}, \sqrt{3})" /> で、ガロア群は <InlineMath math="\mathbb{Z}/2 \times \mathbb{Z}/2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">分類の道具は、ガロア群の元と、添加した冪根との間の対です。自己同型は冪根を 1 の冪根倍に動かすので、その倍率が値になります。<InlineMath math="\Delta / F^{\times n}" /> が有限のとき、この対はガロア群と <InlineMath math="\Delta / F^{\times n}" /> の双対性を与えます。</p>

            <ContentBox type="theorem" title="Theorem 3.5-1 (クンマーの対)">
                <p><InlineMath math="\Delta / F^{\times n}" /> が有限とし、<InlineMath math="K = K_\Delta" />、<InlineMath math="G = \mathrm{Gal}(K/F)" /> とする。<InlineMath math="\alpha^n = a" /> となる <InlineMath math="\alpha \in K" /> をとり、次の対を定める。</p>
                <BlockMath math="G \times \Delta / F^{\times n} \to \mu_n, \quad (\sigma, a) \mapsto \frac{\sigma(\alpha)}{\alpha}" />
                <p className="mt-2">この対は定義できて非退化であり、<InlineMath math="K/F" /> はクンマー拡大で、次が成り立つ。</p>
                <BlockMath math="G \cong \mathrm{Hom}(\Delta / F^{\times n}, \mu_n), \quad [K : F] = |\Delta / F^{\times n}|" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K" /> は有限個の <InlineMath math="x^n - a" /> の積の分解体で、各因子は分離的なので、<InlineMath math="K/F" /> はガロア拡大である。<InlineMath math="\sigma(\alpha)" /> は <InlineMath math="x^n - a" /> の根なので比は <InlineMath math="\mu_n" /> に入る。<InlineMath math="\alpha" /> を <InlineMath math="\zeta \alpha" /> や <InlineMath math="b \alpha" />（<InlineMath math="b \in F^\times" />）に替えても比は変わらないので、対は定まる。</p>
                <p className="mt-2"><InlineMath math="\tau(\alpha) = \eta \alpha" />（<InlineMath math="\eta \in \mu_n \subset F" />）とすると <InlineMath math="\sigma \tau(\alpha) / \alpha = \eta \, \sigma(\alpha) / \alpha" /> なので、<InlineMath math="\sigma" /> について準同型である。<InlineMath math="a" /> についての準同型性は、<InlineMath math="\alpha \beta" /> が <InlineMath math="a b" /> の <InlineMath math="n" /> 乗根であることから従う。</p>
                <p className="mt-2"><InlineMath math="\sigma" /> がすべての <InlineMath math="a" /> と自明に対になれば、すべての生成元 <InlineMath math="\alpha" /> を固定するので <InlineMath math="\sigma = 1" /> である。<InlineMath math="a" /> がすべての <InlineMath math="\sigma" /> と自明に対になれば <InlineMath math="\alpha \in F" /> で、<InlineMath math="a \in F^{\times n}" /> である。</p>
                <p className="mt-2">よって <InlineMath math="G" /> はアーベル群で指数は <InlineMath math="n" /> を割り、次の 2 つの単射がある。</p>
                <BlockMath math="G \hookrightarrow \mathrm{Hom}(\Delta / F^{\times n}, \mu_n), \quad \Delta / F^{\times n} \hookrightarrow \mathrm{Hom}(G, \mu_n)" />
                <p className="mt-2">指数が <InlineMath math="n" /> を割る有限アーベル群 <InlineMath math="A" /> は、構造定理により巡回群の直和で、<InlineMath math="\mathrm{Hom}(A, \mu_n)" /> の位数は <InlineMath math="|A|" /> に等しい。よって 2 つの単射から位数が一致し、どちらも同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">対が非退化であることから、2 つの群の位数が等しくなります。これにより、拡大次数が基礎体の中の代数的な計算だけで決まります。</p>

            <ContentBox type="example" title="Example 3.5-2 (素数の平方根の独立性)">
                <p><InlineMath math="p_1, \ldots, p_k" /> を相異なる素数とする。<InlineMath math="\Delta" /> をこれらと <InlineMath math="\mathbb{Q}^{\times 2}" /> が生成する群とすると、素因数分解の一意性から <InlineMath math="\Delta / \mathbb{Q}^{\times 2} \cong (\mathbb{Z}/2)^k" /> である。よって Theorem 3.5-1 により次が成り立つ。</p>
                <BlockMath math="[\mathbb{Q}(\sqrt{p_1}, \ldots, \sqrt{p_k}) : \mathbb{Q}] = 2^k" />
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分類定理</h2>

            <p className="leading-relaxed">ここまでは、与えた元の冪根を添加しました。逆に、指数が <InlineMath math="n" /> を割るアーベル拡大は、すべてこの形で得られます。</p>

            <ContentBox type="theorem" title="Theorem 3.5-2 (クンマー理論の主定理)">
                <p>次の 2 つの対応 <InlineMath math="\Delta \mapsto K_\Delta" /> は、<InlineMath math="F" /> の代数閉包の中で全単射である。</p>
                <p className="mt-2">(1) <InlineMath math="F^{\times n}" /> を含み <InlineMath math="\Delta / F^{\times n}" /> が有限な部分群 <InlineMath math="\Delta \subset F^\times" /></p>
                <p className="mt-2">(2) <InlineMath math="F" /> の指数 <InlineMath math="n" /> のクンマー拡大</p>
                <p className="mt-2">逆写像は <InlineMath math="K \mapsto F^\times \cap K^{\times n}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K" /> を指数 <InlineMath math="n" /> のクンマー拡大、<InlineMath math="\Delta = F^\times \cap K^{\times n}" /> とする。<InlineMath math="G = \mathrm{Gal}(K/F)" /> を巡回群の直積に分け、各因子以外の積の固定体を <InlineMath math="K_i" /> とする。<InlineMath math="K_i/F" /> は位数 <InlineMath math="d_i" />（<InlineMath math="n" /> の約数）の巡回拡大なので、<InlineMath math="K_i = F(\beta_i)" />、<InlineMath math="\beta_i^{d_i} \in F" /> となる（3-10 体論I の Lemma 7.3-2）。特に <InlineMath math="\beta_i^n \in \Delta" /> である。<InlineMath math="K_i" /> の合成は <InlineMath math="K" /> なので <InlineMath math="K \subset K_\Delta" /> であり、定義から <InlineMath math="K_\Delta \subset K" /> である。</p>
                <p className="mt-2">次に <InlineMath math="\Delta" /> を (1) の部分群とし、<InlineMath math="\Delta' = F^\times \cap K_\Delta^{\times n}" /> とする。<InlineMath math="\Delta \subset \Delta'" /> で <InlineMath math="K_{\Delta'} = K_\Delta" /> なので、Theorem 3.5-1 により <InlineMath math="|\Delta' / F^{\times n}| = [K_\Delta : F] = |\Delta / F^{\times n}|" /> である。よって <InlineMath math="\Delta' = \Delta" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">主定理は、拡大の一覧表を与えます。拡大を分類することは、<InlineMath math="F^{\times} / F^{\times n}" /> の部分群を分類することと同じです。有理数体の 2 次拡大で確かめます。</p>

            <ContentBox type="example" title="Example 3.5-3 (有理数体の 2 次拡大)">
                <p><InlineMath math="n = 2" />、<InlineMath math="F = \mathbb{Q}" /> で位数 <InlineMath math="2" /> の部分群 <InlineMath math="\Delta / \mathbb{Q}^{\times 2}" /> は、平方数でない <InlineMath math="d" /> で生成される。したがって <InlineMath math="\mathbb{Q}" /> の 2 次拡大は <InlineMath math="\mathbb{Q}(\sqrt{d})" />（<InlineMath math="d \neq 1" /> は平方因子をもたない整数）と 1 対 1 に対応する。</p>
            </ContentBox>

            <p className="leading-relaxed">1 の冪根が基礎体にないと、この分類はそのままは使えません。その場合の扱い方を補足します。</p>

            <ContentBox type="remark" title="冪根がない場合">
                <p><InlineMath math="\mu_n \not\subset F" /> のときは、まず <InlineMath math="F(\mu_n)" /> に移ってからクンマー理論を使い、そこから元の体に降ります。数体のアーベル拡大全体の記述は、この方法を出発点とする類体論の主題です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、クンマー理論によりアーベル拡大を分類しました。次の節では、除外していた、標数が次数と同じ場合を扱います。</p>

            <ContentBox type="note" title="§3.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>クンマー拡大は、指数が <InlineMath math="n" /> を割るアーベル拡大である。</li>
                    <li>対 <InlineMath math="(\sigma, a) \mapsto \sigma(\alpha)/\alpha" /> により、<InlineMath math="\mathrm{Gal}(K_\Delta/F) \cong \mathrm{Hom}(\Delta/F^{\times n}, \mu_n)" /> である。</li>
                    <li><InlineMath math="\Delta" /> とクンマー拡大は 1 対 1 に対応する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
